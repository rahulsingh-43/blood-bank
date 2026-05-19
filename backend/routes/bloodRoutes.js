const express = require('express');
const router = express.Router();
const BloodRequest = require('../models/BloodRequest');
const Donation = require('../models/Donation');
const BloodInventory = require('../models/BloodInventory');
const { authMiddleware } = require('../middleware/auth');

// Submit blood request
router.post('/request', authMiddleware, async (req, res) => {
  try {
    const { patientName, bloodGroup, units, hospital, contactNumber, urgency, notes } = req.body;
    const request = new BloodRequest({
      user: req.user._id, patientName, bloodGroup, units, hospital, contactNumber, urgency, notes
    });
    await request.save();
    res.status(201).json({ message: 'Blood request submitted successfully.', request });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get user's blood requests
router.get('/requests/my', authMiddleware, async (req, res) => {
  try {
    const requests = await BloodRequest.find({ user: req.user._id })
      .populate('hospital', 'name address phone')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Schedule donation
router.post('/donate', authMiddleware, async (req, res) => {
  try {
    const { hospital, bloodGroup, scheduledDate, notes } = req.body;
    const donation = new Donation({
      donor: req.user._id, hospital, bloodGroup: bloodGroup || req.user.bloodGroup, scheduledDate, notes
    });
    await donation.save();
    res.status(201).json({ message: 'Donation scheduled successfully.', donation });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get user's donations
router.get('/donations/my', authMiddleware, async (req, res) => {
  try {
    const donations = await Donation.find({ donor: req.user._id })
      .populate('hospital', 'name address phone')
      .sort({ createdAt: -1 });
    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
