const Payment = require('../models/Payment');
const Order = require('../models/Order');
const Message = require('../models/Message');
const crypto = require('crypto');

// @desc Fund Escrow and Hire Talent
// @route POST /api/payments/escrow
// @access Private/Client
const fundEscrow = async (req, res) => {
    const { jobId, freelancerId, amount, paymentMethod, upiId } = req.body;

    try {
        if (paymentMethod === 'upi' && !upiId.includes('@')) {
            return res.status(400).json({ message: 'Invalid UPI ID format' });
        }

        // Generate mock transaction ID
        const transactionId = 'TXN_' + crypto.randomBytes(8).toString('hex').toUpperCase();

        const payment = new Payment({
            job: jobId,
            client: req.user._id,
            freelancer: freelancerId,
            amount: amount,
            status: 'in_escrow',
            paymentMethod: paymentMethod,
            upiId: upiId,
            transactionId: transactionId
        });

        await payment.save();

        // Create Order (Hiring the freelancer officially)
        const order = new Order({
            job: jobId,
            client: req.user._id,
            student: freelancerId,
            amount: amount,
            status: 'active',
            paymentStatus: 'escrowed'
        });
        
        await order.save();

        return res.status(201).json({
            message: 'Payment securely held in escrow. Order created.',
            transactionId: transactionId,
            payment,
            order
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// @desc Release Escrow Payment to Freelancer
// @route POST /api/payments/release
// @access Private/Client
const releasePayment = async (req, res) => {
    const { paymentId } = req.body;

    try {
        const payment = await Payment.findById(paymentId);
        if (!payment) return res.status(404).json({ message: 'Payment not found' });
        if (payment.client.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Unauthorized. Only the client can release funds.' });
        }

        payment.status = 'completed';
        await payment.save();

        // Find associated order and update it
        const order = await Order.findOne({ job: payment.job, student: payment.freelancer });
        if (order) {
            order.status = 'completed';
            order.paymentStatus = 'released';
            await order.save();
        }

        return res.status(200).json({ message: 'Funds successfully released to the freelancer.' });
    } catch(err) {
        return res.status(500).json({ message: err.message });
    }
};

// @desc Dispute Payment
// @route POST /api/payments/dispute
// @access Private/Client
const disputePayment = async (req, res) => {
    const { paymentId } = req.body;

    try {
        const payment = await Payment.findById(paymentId);
        if (!payment) return res.status(404).json({ message: 'Payment not found' });

        payment.status = 'disputed';
        await payment.save();

        const order = await Order.findOne({ job: payment.job, student: payment.freelancer });
        if (order) {
            order.status = 'disputed';
            await order.save();
        }

        return res.status(200).json({ message: 'Payment marked as disputed. Admin has been notified.' });
    } catch(err) {
        return res.status(500).json({ message: err.message });
    }
};

module.exports = { fundEscrow, releasePayment, disputePayment };
