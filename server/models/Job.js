const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  budget: { type: Number, required: true },
  deadline: { type: Date, required: true },
  category: { type: String, required: true },
  skillsRequired: [{ type: String }],
  status: { 
    type: String, 
    enum: ['open', 'in-progress', 'completed', 'cancelled'], 
    default: 'open' 
  },
  proposals: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Proposal' }],
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);
