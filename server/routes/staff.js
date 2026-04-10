const express = require('express');
const router = express.Router();
const Staff = require('../models/Staff');
const authMiddleware = require('../middleware/authMiddleware');

// PROTECTED: Get all staff
router.get('/', authMiddleware, async (req, res) => {
  try {
    const staff = await Staff.find().sort({ name: 1 });
    res.json(staff);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PROTECTED: Add a staff member
router.post('/', authMiddleware, async (req, res) => {
  const staffData = {
    name: req.body.name,
    email: req.body.email.trim().toLowerCase(),
    phone: req.body.phone,
    department: req.body.department,
  };
  
  const staff = new Staff(staffData);

  try {
    const newStaff = await staff.save();
    res.status(201).json(newStaff);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PROTECTED: Delete a staff member
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id);
    if (!staff) return res.status(404).json({ message: 'Staff member not found.' });

    await staff.deleteOne();
    res.json({ message: 'Deleted Staff member.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
