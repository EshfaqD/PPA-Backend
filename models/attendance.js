const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  checkIn: { type: Date },
  checkOut: { type: Date },
  location: { type: String },
  status: { type: String, default: 'Completed' }
});

module.exports = mongoose.model('Attendance', AttendanceSchema);
