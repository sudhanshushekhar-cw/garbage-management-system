const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getPendingRequests,
  acceptRequest,
  markAsPicked,
  getCollectorRoutes,
} = require('../controllers/collectorController');

router.get('/collector/requests/pending', protect, authorize('collector'), getPendingRequests);
router.post('/collector/request/accept/:id', protect, authorize('collector'), acceptRequest);
router.post('/collector/request/picked/:id', protect, authorize('collector'), markAsPicked);
router.get('/collector/routes', protect, authorize('collector'), getCollectorRoutes);

module.exports = router;

