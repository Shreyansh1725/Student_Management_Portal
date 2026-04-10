const mongoose = require('mongoose');

const SubjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  faculty: { type: String, required: true },
  attendance: { type: Number, default: 0 },
  status: { type: String, default: 'Average' },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' } // Added ref to allow tracking per student if we wanted
}, { timestamps: true });

module.exports = mongoose.model('Subject', SubjectSchema);
