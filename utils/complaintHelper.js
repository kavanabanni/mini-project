const Complaint = require('../models/Complaint');

const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};

const detectDuplicateComplaints = async (category, lat, lng) => {
    const complaints = await Complaint.find({
        category,
        status: { $in: ['submitted', 'assigned', 'in_progress'] }
    });

    for (let complaint of complaints) {
        const distance = calculateDistance(
            lat, lng,
            complaint.location.coordinates.lat,
            complaint.location.coordinates.lng
        );
        if (distance < 0.5) {
            return complaint;
        }
    }
    return null;
};

const calculatePriority = (category, upvotes) => {
    const criticalCategories = ['water_leakage', 'drainage'];
    const highCategories = ['pothole', 'streetlight'];

    if (criticalCategories.includes(category) || upvotes > 50) return 'critical';
    if (highCategories.includes(category) || upvotes > 20) return 'high';
    if (upvotes > 5) return 'medium';
    return 'low';
};

module.exports = { calculateDistance, detectDuplicateComplaints, calculatePriority };
