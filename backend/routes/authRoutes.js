const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { authMiddleware } = require('../middleware/auth');

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, mobile, password, bloodGroup } = req.body;
    if (!name || !mobile || !password) {
      return res.status(400).json({ message: 'Name, mobile and password are required.' });
    }
    const exists = await User.findOne({ mobile });
    if (exists) return res.status(400).json({ message: 'Mobile number already registered.' });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, mobile, password: hashed, bloodGroup: bloodGroup || null });
    await user.save();

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: user._id, name: user.name, mobile: user.mobile, role: user.role, bloodGroup: user.bloodGroup } });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { mobile, password } = req.body;
    const user = await User.findOne({ mobile });
    if (!user) return res.status(400).json({ message: 'Invalid credentials.' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials.' });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, mobile: user.mobile, role: user.role, bloodGroup: user.bloodGroup } });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Admin Login
router.post('/admin/login', async (req, res) => {
  try {
    const { mobile, password } = req.body;
    const user = await User.findOne({ mobile, role: 'admin' });
    if (!user) return res.status(400).json({ message: 'Invalid admin credentials.' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid admin credentials.' });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, mobile: user.mobile, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Admin Register
router.post('/admin/register', async (req, res) => {
  try {
    const { name, mobile, password, adminSecret } = req.body;
    if (!name || !mobile || !password || !adminSecret) {
      return res.status(400).json({ message: 'All fields including Admin Secret are required.' });
    }

    if (adminSecret !== process.env.ADMIN_SECRET) {
      return res.status(400).json({ message: 'Invalid admin secret key.' });
    }

    const exists = await User.findOne({ mobile });
    if (exists) return res.status(400).json({ message: 'Mobile number already registered.' });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, mobile, password: hashed, role: 'admin' });
    await user.save();

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: user._id, name: user.name, mobile: user.mobile, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get profile
router.get('/profile', authMiddleware, async (req, res) => {
  res.json(req.user);
});

// Update profile
router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const { name, bloodGroup, address, isDonor } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, bloodGroup, address, isDonor },
      { new: true }
    ).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
