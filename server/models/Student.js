const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const StudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, default: 'Student@123' },
  course: { type: String, required: true },
  attendance: { type: Number, default: 0 },
}, { timestamps: true });

// Hash password before saving — Mongoose 9+ async hooks do NOT use next() callback
StudentSchema.pre('save', async function () {
  if (!this.isModified('password') && !this.isNew) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

module.exports = mongoose.model('Student', StudentSchema);
