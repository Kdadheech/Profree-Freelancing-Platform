const express = require('express');
const router = express.Router();
const { submitProposal, getJobProposals } = require('../controllers/proposalController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('student'), submitProposal);
router.get('/job/:jobId', protect, authorize('client', 'admin'), getJobProposals);

module.exports = router;
