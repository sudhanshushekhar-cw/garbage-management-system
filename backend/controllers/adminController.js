const Collector = require('../models/Collector');
const User = require('../models/User');
const PickupRequest = require('../models/PickupRequest');
const WeeklyRoute = require('../models/WeeklyRoute');

// @desc    Create collector
// @route   POST /api/admin/create-collector
// @access  Private (Admin)
const createCollector = async (req, res) => {
  try {
    const { name, email, phone, password, assignedPincodes } = req.body;

    if (!name || !email || !phone || !password || !assignedPincodes || !Array.isArray(assignedPincodes)) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if collector exists
    const collectorExists = await Collector.findOne({ email });
    if (collectorExists) {
      return res.status(400).json({ message: 'Collector already exists' });
    }

    const collector = await Collector.create({
      name,
      email,
      phone,
      passwordHash: password,
      assignedPincodes,
    });

    res.status(201).json({
      message: 'Collector created successfully',
      collector: {
        id: collector._id,
        name: collector.name,
        email: collector.email,
        phone: collector.phone,
        assignedPincodes: collector.assignedPincodes,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all collectors
// @route   GET /api/admin/collectors
// @access  Private (Admin)
const getCollectors = async (req, res) => {
  try {
    const collectors = await Collector.find().select('-passwordHash').sort({ createdAt: -1 });

    res.json({
      collectors,
      total: collectors.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update collector
// @route   PUT /api/admin/collector/:id
// @access  Private (Admin)
const updateCollector = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, assignedPincodes } = req.body;

    const collector = await Collector.findById(id);
    if (!collector) {
      return res.status(404).json({ message: 'Collector not found' });
    }

    if (name) collector.name = name;
    if (email) collector.email = email;
    if (phone) collector.phone = phone;
    if (assignedPincodes && Array.isArray(assignedPincodes)) {
      collector.assignedPincodes = assignedPincodes;
    }

    await collector.save();

    res.json({
      message: 'Collector updated successfully',
      collector: {
        id: collector._id,
        name: collector.name,
        email: collector.email,
        phone: collector.phone,
        assignedPincodes: collector.assignedPincodes,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete collector
// @route   DELETE /api/admin/collector/:id
// @access  Private (Admin)
const deleteCollector = async (req, res) => {
  try {
    const { id } = req.params;

    const collector = await Collector.findById(id);
    if (!collector) {
      return res.status(404).json({ message: 'Collector not found' });
    }

    await Collector.findByIdAndDelete(id);

    res.json({
      message: 'Collector deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create weekly route
// @route   POST /api/admin/routes/add
// @access  Private (Admin)
const createRoute = async (req, res) => {
  try {
    const { collectorId, pincode, dayOfWeek, time } = req.body;

    if (!collectorId || !pincode || !dayOfWeek || !time) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if collector exists
    const collector = await Collector.findById(collectorId);
    if (!collector) {
      return res.status(404).json({ message: 'Collector not found' });
    }

    // Check if collector is assigned to this pincode
    if (!collector.assignedPincodes.includes(pincode)) {
      return res.status(400).json({ message: 'Collector is not assigned to this pincode' });
    }

    const route = await WeeklyRoute.create({
      collectorId,
      pincode,
      dayOfWeek,
      time,
    });

    res.status(201).json({
      message: 'Route created successfully',
      route,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Route already exists for this collector, pincode, and day' });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all routes
// @route   GET /api/admin/routes
// @access  Private (Admin)
const getRoutes = async (req, res) => {
  try {
    const routes = await WeeklyRoute.find()
      .populate('collectorId', 'name email phone assignedPincodes')
      .sort({ dayOfWeek: 1, time: 1 });

    res.json({
      routes,
      total: routes.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all requests with filters
// @route   GET /api/admin/requests
// @access  Private (Admin)
const getRequests = async (req, res) => {
  try {
    const { pincode, status, date } = req.query;

    let query = {};

    if (pincode) {
      query.pincode = pincode;
    }

    if (status) {
      query.status = status;
    }

    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.createdAt = { $gte: startDate, $lte: endDate };
    }

    const requests = await PickupRequest.find(query)
      .populate('userId', 'name email phone')
      .populate('collectorId', 'name email phone')
      .sort({ createdAt: -1 });

    // Calculate statistics
    const total = requests.length;
    const pending = requests.filter((r) => r.status === 'Pending').length;
    const accepted = requests.filter((r) => r.status === 'Accepted').length;
    const picked = requests.filter((r) => r.status === 'Picked').length;

    res.json({
      requests,
      total,
      pending,
      accepted,
      picked,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin)
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-passwordHash').sort({ createdAt: -1 });

    res.json({
      users,
      total: users.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get dashboard analytics
// @route   GET /api/admin/dashboard
// @access  Private (Admin)
const getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalRequests = await PickupRequest.countDocuments();

    // Requests this week
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const requestsThisWeek = await PickupRequest.countDocuments({
      createdAt: { $gte: oneWeekAgo },
    });

    // Status counts
    const completed = await PickupRequest.countDocuments({ status: 'Picked' });
    const pending = await PickupRequest.countDocuments({ status: 'Pending' });
    const accepted = await PickupRequest.countDocuments({ status: 'Accepted' });

    res.json({
      totalUsers,
      totalRequests,
      requestsThisWeek,
      completed,
      pending,
      accepted,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createCollector,
  getCollectors,
  updateCollector,
  deleteCollector,
  createRoute,
  getRoutes,
  getRequests,
  getUsers,
  getDashboard,
};

