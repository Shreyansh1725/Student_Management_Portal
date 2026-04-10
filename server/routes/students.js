const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Student = require('../models/Student');
const authMiddleware = require('../middleware/authMiddleware');

// ─── PUBLIC: Student Login ────────────────────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const student = await Student.findOne({ email: email.trim().toLowerCase() });
    if (!student) return res.status(404).json({ message: 'No student found with this email.' });

    // Compare provided password against the stored bcrypt hash
    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) return res.status(401).json({ message: 'Incorrect password.' });

    // Generate JWT token (expires in 8 hours)
    const token = jwt.sign(
      { id: student._id, role: 'student', name: student.name },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({ token, student });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── PROTECTED: Get all students ─────────────────────────────────────────────
router.get('/', authMiddleware, async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── PROTECTED: Create one student ───────────────────────────────────────────
router.post('/', authMiddleware, async (req, res) => {
  const studentData = {
    name: req.body.name,
    email: req.body.email.trim().toLowerCase(),
    course: req.body.course,
    attendance: req.body.attendance || 0,
  };
  // Only set password if explicitly provided; otherwise pre-save hook uses 'Student@123'
  if (req.body.password && req.body.password.trim() !== '') {
    studentData.password = req.body.password.trim();
  }
  const student = new Student(studentData);

  try {
    const newStudent = await student.save();
    res.status(201).json(newStudent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ─── PROTECTED: Update one student ───────────────────────────────────────────
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    if (req.body.name != null) student.name = req.body.name;
    if (req.body.email != null) student.email = req.body.email;
    if (req.body.course != null) student.course = req.body.course;
    if (req.body.attendance != null) student.attendance = req.body.attendance;

    const updatedStudent = await student.save();
    res.json(updatedStudent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ─── PROTECTED: Delete one student ───────────────────────────────────────────
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    await student.deleteOne();
    res.json({ message: 'Deleted Student' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
