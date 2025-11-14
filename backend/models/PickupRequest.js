const mongoose = require('mongoose');

const pickupRequestSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
  },
  userName: {
    type: String,
    required: true,
  },
  userPhone: {
    type: String,
    required: true,
  },
  pincode: {
    type: String,
    required: [true, 'Pincode is required'],
  },
  collectorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Collector',
    default: null,
  },
  status: {
    type: String,
    enum: ['Pending', 'Accepted', 'Picked'],
    default: 'Pending',
  },
  photoUrl: {
    type: String,
    default: null,
  },
  eta: {
    type: String,
    default: null,
  },
  acceptedAt: {
    type: Date,
    default: null,
  },
  pickedAt: {
    type: Date,
    default: null,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('PickupRequest', pickupRequestSchema);

