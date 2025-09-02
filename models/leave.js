const mongoose = require('mongoose');

const LeaveSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  type: { type: String, required: true },
  from: { type: Date, required: true },
  to: { type: Date, required: true },
  days: { type: Number, required: true },
  reason: { type: String, required: true },
  status: { type: String, default: 'Pending' }
}, {
  timestamps: true
});

module.exports = mongoose.model('Leave', LeaveSchema, 'leaves');
