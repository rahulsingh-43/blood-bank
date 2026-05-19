const express = require('express');
const router = express.Router();
const Hospital = require('../models/Hospital');
const BloodInventory = require('../models/BloodInventory');
const { authMiddleware } = require('../middleware/auth');

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

// Get all hospitals with blood inventory
router.get('/', async (req, res) => {
  try {
    const hospitals = await Hospital.find({ isActive: true });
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

// Get single hospital
router.get('/:id', async (req, res) => {
  try {
    const hospital = await Hospital.findById(req.params.id);
    if (!hospital) return res.status(404).json({ message: 'Hospital not found' });
    const inventory = await BloodInventory.find({ hospital: hospital._id });
    const bloodData = {};
    BLOOD_GROUPS.forEach(g => { bloodData[g] = 0; });
    inventory.forEach(i => { bloodData[i.bloodGroup] = i.units; });
    res.json({ ...hospital.toObject(), bloodInventory: bloodData });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get district-wide blood summary
router.get('/summary/district', async (req, res) => {
  try {
    const summary = {};
    BLOOD_GROUPS.forEach(g => { summary[g] = 0; });
    const inventories = await BloodInventory.find();
    inventories.forEach(i => { summary[i.bloodGroup] += i.units; });
    res.json(summary);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
