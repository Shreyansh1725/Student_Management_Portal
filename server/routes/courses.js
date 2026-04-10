const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const authMiddleware = require('../middleware/authMiddleware');

// ─── PROTECTED: Get all courses ───────────────────────────────────────────────
router.get('/', authMiddleware, async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── PROTECTED: Create one course ────────────────────────────────────────────
router.post('/', authMiddleware, async (req, res) => {
  const course = new Course({
    name: req.body.name,
    code: req.body.code
  });

  try {
    const newCourse = await course.save();
    res.status(201).json(newCourse);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ─── PROTECTED: Delete one course ────────────────────────────────────────────
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    await course.deleteOne();
    res.json({ message: 'Deleted Course' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
