const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  createCollector,
  getCollectors,
  updateCollector,
  deleteCollector,
  createRoute,
  getRoutes,
  getRequests,
  getUsers,
  getDashboard,
} = require('../controllers/adminController');

router.post('/admin/create-collector', protect, authorize('admin'), createCollector);
router.get('/admin/collectors', protect, authorize('admin'), getCollectors);
router.put('/admin/collector/:id', protect, authorize('admin'), updateCollector);
router.delete('/admin/collector/:id', protect, authorize('admin'), deleteCollector);
router.post('/admin/routes/add', protect, authorize('admin'), createRoute);
router.get('/admin/routes', protect, authorize('admin'), getRoutes);
router.get('/admin/requests', protect, authorize('admin'), getRequests);
router.get('/admin/users', protect, authorize('admin'), getUsers);
router.get('/admin/dashboard', protect, authorize('admin'), getDashboard);

module.exports = router;

