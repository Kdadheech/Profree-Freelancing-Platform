const express = require('express');
const router = express.Router();
const { fundEscrow, releasePayment, disputePayment } = require('../controllers/paymentController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/escrow', protect, authorize('client'), fundEscrow);
router.post('/release', protect, authorize('client'), releasePayment);
router.post('/dispute', protect, authorize('client'), disputePayment);

module.exports = router;
