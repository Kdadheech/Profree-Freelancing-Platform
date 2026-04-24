const Order = require('../models/Order');
const Job = require('../models/Job');
const Proposal = require('../models/Proposal');

// @desc    Create an order (Accept Proposal)
// @route   POST /api/orders
// @access  Private/Client
const createOrder = async (req, res) => {
  const { jobId, proposalId } = req.body;

  try {
    const job = await Job.findById(jobId);
    const proposal = await Proposal.findById(proposalId);

    if (!job || !proposal) {
      return res.status(404).json({ message: 'Job or Proposal not found' });
    }

    const order = new Order({
      job: jobId,
      client: req.user._id,
      student: proposal.student,
      proposal: proposalId,
      amount: proposal.bidAmount,
      status: 'active',
      paymentStatus: 'escrowed', // Mocked payment
    });

    const createdOrder = await order.save();

    // Update job status
    job.status = 'in-progress';
    await job.save();

    // Update proposal status
    proposal.status = 'accepted';
    await proposal.save();

    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    const filter = req.user.role === 'student' ? { student: req.user._id } : { client: req.user._id };
    const orders = await Order.find(filter).populate('job', 'title').populate('student', 'name').populate('client', 'name');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createOrder, getMyOrders };
