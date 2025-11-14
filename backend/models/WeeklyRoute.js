const mongoose = require('mongoose');

const weeklyRouteSchema = new mongoose.Schema({
  collectorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Collector',
    required: [true, 'Collector ID is required'],
  },
  pincode: {
    type: String,
    required: [true, 'Pincode is required'],
  },
  dayOfWeek: {
    type: String,
    required: [true, 'Day of week is required'],
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  },
  time: {
    type: String,
    required: [true, 'Time is required'],
    match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Please provide time in HH:MM format'],
  },
}, {
  timestamps: true,
});

// Prevent duplicate routes
weeklyRouteSchema.index({ collectorId: 1, pincode: 1, dayOfWeek: 1 }, { unique: true });

module.exports = mongoose.model('WeeklyRoute', weeklyRouteSchema);

