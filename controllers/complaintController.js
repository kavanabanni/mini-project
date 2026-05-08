const Complaint = require('../models/Complaint');
const User = require('../models/User');
const { detectDuplicateComplaints, calculatePriority } = require('../utils/complaintHelper');
const { routeComplaintToOffice } = require('../utils/officeRouter');

exports.createComplaint = async (req, res) => {
    try {
        const { category, title, description, location } = req.body;

        const locationData = typeof location === 'string' ? JSON.parse(location) : location;

        const duplicate = await detectDuplicateComplaints(
            category,
            locationData.coordinates.lat,
            locationData.coordinates.lng
        );

        const officeRouting = routeComplaintToOffice(category);

        const complaintData = {
            userId: req.user.id,
            category,
            title,
            description,
            location: locationData,
            priority: calculatePriority(category, 0),
            assignedOffice: officeRouting.assignedOffice,
            officeDetails: officeRouting.officeDetails
        };

        if (duplicate) {
            complaintData.isDuplicate = true;
            complaintData.duplicateOf = duplicate._id;
        }

        if (req.files && req.files.length > 0) {
            complaintData.images = req.files.map(file => file.filename);
        }

        const complaint = await Complaint.create(complaintData);

        complaint.timeline.push({
            status: 'submitted',
            comment: 'Complaint submitted and routed to ' + complaint.officeDetails.name,
            updatedBy: req.user.id
        });

        await complaint.save();

        res.status(201).json({
            success: true,
            data: complaint,
            isDuplicate: !!duplicate,
            duplicateComplaint: duplicate,
            routedTo: {
                office: complaint.assignedOffice,
                details: complaint.officeDetails
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getComplaints = async (req, res) => {
    try {
        const { category, status, priority, search } = req.query;
        let query = {};

        if (req.user.role === 'citizen') {
            query.userId = req.user.id;
        } else if (req.user.role === 'worker') {
            query.assignedTo = req.user.id;
        }

        if (category) query.category = category;
        if (status) query.status = status;
        if (priority) query.priority = priority;
        if (search) {
            query.$or = [
                { complaintId: { $regex: search, $options: 'i' } },
                { title: { $regex: search, $options: 'i' } }
            ];
        }

        const complaints = await Complaint.find(query)
            .populate('userId', 'name email')
            .populate('assignedTo', 'name')
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, count: complaints.length, data: complaints });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id)
            .populate('userId', 'name email phone')
            .populate('assignedTo', 'name email')
            .populate('timeline.updatedBy', 'name');

        if (!complaint) {
            return res.status(404).json({ success: false, message: 'Complaint not found' });
        }

        res.status(200).json({ success: true, data: complaint });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getComplaintByComplaintId = async (req, res) => {
    try {
        const complaint = await Complaint.findOne({ complaintId: req.params.complaintId })
            .populate('userId', 'name email phone')
            .populate('assignedTo', 'name email')
            .populate('timeline.updatedBy', 'name');

        if (!complaint) {
            return res.status(404).json({ success: false, message: 'Complaint not found' });
        }

        res.status(200).json({ success: true, data: complaint });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateComplaintStatus = async (req, res) => {
    try {
        const { status, comment } = req.body;

        const complaint = await Complaint.findById(req.params.id).populate('userId', 'email');

        if (!complaint) {
            return res.status(404).json({ success: false, message: 'Complaint not found' });
        }

        complaint.status = status;

        complaint.timeline.push({
            status,
            comment: comment || 'Status updated to ' + status,
            updatedBy: req.user.id
        });

        if (status === 'resolved') {
            complaint.resolvedAt = Date.now();
        }

        await complaint.save();

        res.status(200).json({ success: true, data: complaint });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.assignComplaint = async (req, res) => {
    try {
        const { workerId } = req.body;

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({ success: false, message: 'Complaint not found' });
        }

        const worker = await User.findById(workerId);
        if (!worker || worker.role !== 'worker') {
            return res.status(400).json({ success: false, message: 'Invalid worker ID' });
        }

        complaint.assignedTo = workerId;
        complaint.status = 'assigned';

        complaint.timeline.push({
            status: 'assigned',
            comment: 'Assigned to ' + worker.name,
            updatedBy: req.user.id
        });

        await complaint.save();

        res.status(200).json({ success: true, data: complaint });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.resolveComplaint = async (req, res) => {
    try {
        const { comment } = req.body;

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({ success: false, message: 'Complaint not found' });
        }

        if (req.file) {
            complaint.resolutionImage = req.file.filename;
        }

        complaint.resolutionComment = comment;
        complaint.status = 'resolved';
        complaint.resolvedAt = Date.now();

        complaint.timeline.push({
            status: 'resolved',
            comment: comment || 'Complaint resolved',
            updatedBy: req.user.id
        });

        await complaint.save();

        res.status(200).json({ success: true, data: complaint });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getComplaintStats = async (req, res) => {
    try {
        const totalComplaints = await Complaint.countDocuments();
        const resolvedComplaints = await Complaint.countDocuments({ status: 'resolved' });
        const pendingComplaints = await Complaint.countDocuments({
            status: { $in: ['submitted', 'assigned', 'in_progress'] }
        });

        const categoryStats = await Complaint.aggregate([
            { $group: { _id: '$category', count: { $sum: 1 } } }
        ]);

        const departmentStats = await Complaint.aggregate([
            { $group: { _id: '$assignedOffice', count: { $sum: 1 } } }
        ]);

        const statusStats = await Complaint.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 } } }
        ]);

        res.status(200).json({
            success: true,
            data: {
                total: totalComplaints,
                resolved: resolvedComplaints,
                pending: pendingComplaints,
                byCategory: categoryStats,
                byDepartment: departmentStats,
                byStatus: statusStats
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.upvoteComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({ success: false, message: 'Complaint not found' });
        }

        complaint.upvotes += 1;
        complaint.priority = calculatePriority(complaint.category, complaint.upvotes);

        await complaint.save();

        res.status(200).json({ success: true, data: complaint });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
