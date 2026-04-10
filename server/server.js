const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sms_db';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connection established successfully!'))
  .catch((err) => console.log('MongoDB connection error: ', err));

const Admin = require('./models/Admin');

// ─── PUBLIC: Admin Register ───────────────────────────────────────────────────
app.post('/api/auth/admin-register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'Name, email and password are required.' });

    const existing = await Admin.findOne({ email: email.trim().toLowerCase() });
    if (existing)
      return res.status(409).json({ message: 'An admin with this email already exists.' });

    const admin = new Admin({ name, email: email.trim().toLowerCase(), password });
    await admin.save();

    const token = jwt.sign(
      { id: admin._id, role: 'admin', name: admin.name },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );
    res.status(201).json({ token, user: { role: 'admin', name: admin.name } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── PUBLIC: Admin Login ──────────────────────────────────────────────────────
app.post('/api/auth/admin-login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email: email.trim().toLowerCase() });
    if (!admin)
      return res.status(404).json({ message: 'No admin found with this email.' });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch)
      return res.status(401).json({ message: 'Incorrect password.' });

    const token = jwt.sign(
      { id: admin._id, role: 'admin', name: admin.name },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );
    res.json({ token, user: { role: 'admin', name: admin.name } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Routes Configuration
const studentRoutes = require('./routes/students');
const staffRoutes = require('./routes/staff');
const courseRoutes = require('./routes/courses');
const subjectRoutes = require('./routes/subjects');
const leaveRoutes = require('./routes/leaves');

app.use('/api/students', studentRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/subjects', subjectRoutes);
app.use('/api/leaves', leaveRoutes);

// Health Check Route
app.get('/', (req, res) => {
  res.send('SMS Backend is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
