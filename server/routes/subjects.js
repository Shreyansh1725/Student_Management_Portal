const express = require('express');
const router = express.Router();
const Subject = require('../models/Subject');
const authMiddleware = require('../middleware/authMiddleware');

// ─── PROTECTED: Get all subjects ──────────────────────────────────────────────
router.get('/', authMiddleware, async (req, res) => {
  try {
    const subjects = await Subject.find();
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── PROTECTED: Create one subject ───────────────────────────────────────────
router.post('/', authMiddleware, async (req, res) => {
  const subject = new Subject({
    name: req.body.name,
    faculty: req.body.faculty,
    attendance: req.body.attendance || 0,
    status: req.body.status || 'Average',
    studentId: req.body.studentId
  });

  try {
    const newSubject = await subject.save();
    res.status(201).json(newSubject);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ─── PROTECTED: Update one subject ───────────────────────────────────────────
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id);
    if (!subject) return res.status(404).json({ message: 'Subject not found' });

    if (req.body.name != null) subject.name = req.body.name;
    if (req.body.faculty != null) subject.faculty = req.body.faculty;
    if (req.body.attendance != null) subject.attendance = req.body.attendance;
    if (req.body.status != null) subject.status = req.body.status;

    const updatedSubject = await subject.save();
    res.json(updatedSubject);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ─── PROTECTED: Delete one subject ───────────────────────────────────────────
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id);
    if (!subject) return res.status(404).json({ message: 'Subject not found' });

    await subject.deleteOne();
    res.json({ message: 'Deleted Subject' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
