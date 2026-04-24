const Proposal = require('../models/Proposal');
const Job = require('../models/Job');

// @desc    Submit a proposal
// @route   POST /api/proposals
// @access  Private/Student
const submitProposal = async (req, res) => {
  const { job, message, bidAmount, deliveryDays } = req.body;

  try {
    const jobExists = await Job.findById(job);
    if (!jobExists) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const proposal = new Proposal({
      job,
      student: req.user._id,
      message,
      bidAmount,
      deliveryDays,
    });

    const createdProposal = await proposal.save();
    
    // Add proposal to job
    jobExists.proposals.push(createdProposal._id);
    await jobExists.save();

    res.status(201).json(createdProposal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get proposals for a job
// @route   GET /api/proposals/job/:jobId
// @access  Private/Client
const getJobProposals = async (req, res) => {
  try {
    const proposals = await Proposal.find({ job: req.params.jobId }).populate('student', 'name bio profilePhoto skills ratings');
    res.json(proposals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { submitProposal, getJobProposals };
