const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
    complaintId: {
        type: String,
        unique: true,
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    category: {
        type: String,
        required: [true, 'Please select a category'],
        enum: ['pothole', 'garbage', 'water_leakage', 'streetlight', 'drainage']
    },
    title: {
        type: String,
        required: [true, 'Please provide a title'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please provide a description']
    },
    location: {
        address: {
            type: String,
            required: true
        },
        coordinates: {
            lat: { type: Number, required: true },
            lng: { type: Number, required: true }
        }
    },
    images: [{ type: String }],
    status: {
        type: String,
        enum: ['submitted', 'assigned', 'in_progress', 'resolved', 'rejected'],
        default: 'submitted'
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high', 'critical'],
        default: 'medium'
    },
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    assignedOffice: {
        type: String,
        enum: ['municipal', 'engineering', 'sanitation', 'water', 'electrical'],
        default: 'municipal'
    },
    officeDetails: {
        name: String,
        address: String,
        phone: String,
        email: String,
        website: String,
        portal: String
    },
    timeline: [{
        status: String,
        comment: String,
        updatedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        timestamp: {
            type: Date,
            default: Date.now
        }
    }],
    resolutionImage: { type: String, default: null },
    resolutionComment: { type: String, default: null },
    resolvedAt: { type: Date, default: null },
    upvotes: { type: Number, default: 0 },
    isDuplicate: { type: Boolean, default: false },
    duplicateOf: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Complaint',
        default: null
    }
}, {
    timestamps: true
});

complaintSchema.pre('save', async function(next) {
    if (!this.complaintId) {
        const count = await mongoose.model('Complaint').countDocuments();
        this.complaintId = 'TMC' + Date.now() + (count + 1);
    }
    next();
});

module.exports = mongoose.model('Complaint', complaintSchema);
