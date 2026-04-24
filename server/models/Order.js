const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  proposal: { type: mongoose.Schema.Types.ObjectId, ref: 'Proposal' },
  amount: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['active', 'submitted', 'completed', 'cancelled', 'disputed'], 
    default: 'active' 
  },
  paymentStatus: { 
    type: String, 
    enum: ['pending', 'escrowed', 'released', 'refunded'], 
    default: 'pending' 
  },
  submissionLink: String,
  submissionMessage: String,
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
