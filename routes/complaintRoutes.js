const express = require('express');
const router = express.Router();
const {
    createComplaint,
    getComplaints,
    getComplaint,
    getComplaintByComplaintId,
    updateComplaintStatus,
    assignComplaint,
    resolveComplaint,
    getComplaintStats,
    upvoteComplaint
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.use(protect);

router.route('/')
    .get(getComplaints)
    .post(upload.array('images', 5), createComplaint);

router.get('/stats', authorize('admin'), getComplaintStats);
router.get('/track/:complaintId', getComplaintByComplaintId);

router.route('/:id')
    .get(getComplaint);

router.put('/:id/status', authorize('admin', 'worker'), updateComplaintStatus);
router.put('/:id/assign', authorize('admin'), assignComplaint);
router.put('/:id/resolve', authorize('worker'), upload.single('resolutionImage'), resolveComplaint);
router.put('/:id/upvote', upvoteComplaint);

module.exports = router;
