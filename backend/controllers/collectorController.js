const PickupRequest = require('../models/PickupRequest');
const WeeklyRoute = require('../models/WeeklyRoute');

// @desc    Get pending requests for collector's pincodes
// @route   GET /api/collector/requests/pending
// @access  Private (Collector)
const getPendingRequests = async (req, res) => {
  try {
    const collector = req.user;

    const requests = await PickupRequest.find({
      pincode: { $in: collector.assignedPincodes },
      status: 'Pending',
    })
      .populate('userId', 'name phone email')
      .sort({ createdAt: -1 });

    res.json({
      requests,
      total: requests.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Accept pickup request
// @route   POST /api/collector/request/accept/:id
// @access  Private (Collector)
const acceptRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { eta } = req.body;
    const collector = req.user;

    const request = await PickupRequest.findById(id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Check if collector is assigned to this pincode
    if (!collector.assignedPincodes.includes(request.pincode)) {
      return res.status(403).json({ message: 'Not authorized to accept this request' });
    }

    if (request.status !== 'Pending') {
      return res.status(400).json({ message: 'Request is not pending' });
    }

    request.status = 'Accepted';
    request.collectorId = collector._id;
    request.acceptedAt = new Date();
    if (eta) {
      request.eta = eta;
    }

    await request.save();

    res.json({
      message: 'Request accepted successfully',
      request,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Mark request as picked
// @route   POST /api/collector/request/picked/:id
// @access  Private (Collector)
const markAsPicked = async (req, res) => {
  try {
    const { id } = req.params;
    const collector = req.user;

    const request = await PickupRequest.findById(id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Check if collector is assigned to this request
    if (request.collectorId.toString() !== collector._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this request' });
    }

    if (request.status === 'Picked') {
      return res.status(400).json({ message: 'Request already marked as picked' });
    }

    request.status = 'Picked';
    request.pickedAt = new Date();

    await request.save();

    res.json({
      message: 'Request marked as picked successfully',
      request,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get collector's weekly routes
// @route   GET /api/collector/routes
// @access  Private (Collector)
const getCollectorRoutes = async (req, res) => {
  try {
    const collector = req.user;

    const routes = await WeeklyRoute.find({ collectorId: collector._id })
      .sort({ dayOfWeek: 1, time: 1 });

    res.json({
      routes,
      total: routes.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPendingRequests,
  acceptRequest,
  markAsPicked,
  getCollectorRoutes,
};

