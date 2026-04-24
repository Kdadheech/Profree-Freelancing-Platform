const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' }, // Optional context
  order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' }, // Optional context
  isRead: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Message', messageSchema);
