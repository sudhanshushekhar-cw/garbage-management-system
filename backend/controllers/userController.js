const PickupRequest = require('../models/PickupRequest');
const Collector = require('../models/Collector');
const WeeklyRoute = require('../models/WeeklyRoute');

// @desc    Create pickup request
// @route   POST /api/request/create
// @access  Private (User)
const createRequest = async (req, res) => {
  try {
    const { photoUrl } = req.body;
    const user = req.user;

    // Find collector for user's pincode
    const collector = await Collector.findOne({
      assignedPincodes: user.pincode,
    });

    const request = await PickupRequest.create({
      userId: user._id,
      userName: user.name,
      userPhone: user.phone,
      pincode: user.pincode,
      collectorId: collector ? collector._id : null,
      photoUrl: photoUrl || null,
    });

    res.status(201).json({
      message: 'Pickup request created successfully',
      request,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's requests
// @route   GET /api/request/my
// @access  Private (User)
const getMyRequests = async (req, res) => {
  try {
    const requests = await PickupRequest.find({ userId: req.user._id })
      .populate('collectorId', 'name phone email')
      .sort({ createdAt: -1 });

    res.json({
      requests,
      total: requests.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get weekly route for pincode
// @route   GET /api/collector/weekly-route
// @access  Public
const getWeeklyRoute = async (req, res) => {
  try {
    const { pincode } = req.query;

    if (!pincode) {
      return res.status(400).json({ message: 'Pincode is required' });
    }

    const routes = await WeeklyRoute.find({ pincode })
      .populate('collectorId', 'name phone email')
      .sort({ dayOfWeek: 1, time: 1 });

    res.json({
      routes,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createRequest,
  getMyRequests,
  getWeeklyRoute,
};

