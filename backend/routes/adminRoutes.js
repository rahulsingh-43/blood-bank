const express = require('express');
const router = express.Router();
const Hospital = require('../models/Hospital');
const BloodInventory = require('../models/BloodInventory');
const BloodRequest = require('../models/BloodRequest');
const Donation = require('../models/Donation');
const User = require('../models/User');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

// Admin dashboard stats
router.get('/stats', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalHospitals = await Hospital.countDocuments({ isActive: true });
    const pendingRequests = await BloodRequest.countDocuments({ status: 'pending' });
    const totalDonations = await Donation.countDocuments({ status: 'completed' });
    const bloodSummary = {};
    BLOOD_GROUPS.forEach(g => { bloodSummary[g] = 0; });
    const inventories = await BloodInventory.find();
    inventories.forEach(i => { bloodSummary[i.bloodGroup] += i.units; });
    res.json({ totalUsers, totalHospitals, pendingRequests, totalDonations, bloodSummary });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ---- HOSPITAL MANAGEMENT ----
router.post('/hospitals', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const hospital = new Hospital(req.body);
    await hospital.save();
    // Init inventory for all blood groups
    await Promise.all(BLOOD_GROUPS.map(g =>
      BloodInventory.create({ hospital: hospital._id, bloodGroup: g, units: 0 })
    ));
    res.status(201).json(hospital);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.get('/hospitals', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const hospitals = await Hospital.find();
    const result = await Promise.all(hospitals.map(async (h) => {
      const inventory = await BloodInventory.find({ hospital: h._id });
      const bloodData = {};
      BLOOD_GROUPS.forEach(g => { bloodData[g] = 0; });
      inventory.forEach(i => { bloodData[i.bloodGroup] = i.units; });
      return { ...h.toObject(), bloodInventory: bloodData };
    }));
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.put('/hospitals/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const hospital = await Hospital.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(hospital);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.delete('/hospitals/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await Hospital.findByIdAndDelete(req.params.id);
    await BloodInventory.deleteMany({ hospital: req.params.id });
    res.json({ message: 'Hospital deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ---- INVENTORY MANAGEMENT ----
router.put('/inventory/:hospitalId/:bloodGroup', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { units } = req.body;
    const inv = await BloodInventory.findOneAndUpdate(
      { hospital: req.params.hospitalId, bloodGroup: req.params.bloodGroup },
      { units, lastUpdated: Date.now() },
      { new: true, upsert: true }
    );
    res.json(inv);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ---- USERS ----
router.get('/users', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.delete('/users/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ---- BLOOD REQUESTS ----
router.get('/requests', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const requests = await BloodRequest.find()
      .populate('user', 'name mobile')
      .populate('hospital', 'name address')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.put('/requests/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const request = await BloodRequest.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ---- DONATIONS ----
router.get('/donations', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const donations = await Donation.find()
      .populate('donor', 'name mobile bloodGroup')
      .populate('hospital', 'name address')
      .sort({ createdAt: -1 });
    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.put('/donations/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const donation = await Donation.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true })
      .populate('donor', 'name mobile bloodGroup')
      .populate('hospital', 'name');
    // If completed, update inventory
    if (req.body.status === 'completed') {
      await BloodInventory.findOneAndUpdate(
        { hospital: donation.hospital._id, bloodGroup: donation.bloodGroup },
        { $inc: { units: donation.units }, lastUpdated: Date.now() },
        { upsert: true }
      );
    }
    res.json(donation);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
