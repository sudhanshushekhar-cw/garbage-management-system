const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  createRequest,
  getMyRequests,
  getWeeklyRoute,
} = require('../controllers/userController');

router.post('/request/create', protect, authorize('user'), createRequest);
router.get('/request/my', protect, authorize('user'), getMyRequests);
router.get('/collector/weekly-route', getWeeklyRoute);

module.exports = router;

