const express = require('express');
const router = express.Router();
const LeaveApplication = require('../models/LeaveApplication');
const authMiddleware = require('../middleware/authMiddleware');

// ─── Student: Apply for Leave ────────────────────────────────────────────────
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { reason, fromDate, toDate } = req.body;

    if (!reason || !fromDate || !toDate) {
      return res.status(400).json({ message: 'Reason, fromDate and toDate are required.' });
    }

    const leave = new LeaveApplication({
      studentId: req.user.id,
      studentName: req.user.name,
      reason,
      fromDate,
      toDate,
    });

    const saved = await leave.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── Admin: Get All Leave Applications ───────────────────────────────────────
router.get('/', authMiddleware, async (req, res) => {
  try {
    const leaves = await LeaveApplication.find().sort({ appliedOn: -1 });
    res.json(leaves);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── Student: Get My Leave Applications ──────────────────────────────────────
router.get('/my', authMiddleware, async (req, res) => {
  try {
    const leaves = await LeaveApplication.find({ studentId: req.user.id }).sort({ appliedOn: -1 });
    res.json(leaves);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── Admin: Approve or Reject a Leave ────────────────────────────────────────
router.put('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;

    if (!['Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({ message: 'Status must be Approved or Rejected.' });
    }

    const leave = await LeaveApplication.findById(req.params.id);
    if (!leave) return res.status(404).json({ message: 'Leave application not found.' });

    leave.status = status;
    const updated = await leave.save();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── Admin: Delete a Leave Application ───────────────────────────────────────
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const leave = await LeaveApplication.findById(req.params.id);
    if (!leave) return res.status(404).json({ message: 'Leave application not found.' });
    await leave.deleteOne();
    res.json({ message: 'Leave application deleted.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
