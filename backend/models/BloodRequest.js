const mongoose = require('mongoose');

const bloodRequestSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  patientName: { type: String, required: true },
  bloodGroup: {
    type: String,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    required: true
  },
  units: { type: Number, required: true, min: 1 },
  hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true },
  contactNumber: { type: String, required: true },
  urgency: { type: String, enum: ['normal', 'urgent', 'critical'], default: 'normal' },
  status: { type: String, enum: ['pending', 'approved', 'fulfilled', 'rejected'], default: 'pending' },
  notes: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('BloodRequest', bloodRequestSchema);
