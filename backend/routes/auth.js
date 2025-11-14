const express = require('express');
const router = express.Router();
const {
  registerUser,
  registerCollector,
  registerAdmin,
  loginUser,
  loginCollector,
  loginAdmin,
} = require('../controllers/authController');

router.post('/register-user', registerUser);
router.post('/register-collector', registerCollector);
router.post('/register-admin', registerAdmin);
router.post('/login-user', loginUser);
router.post('/login-collector', loginCollector);
router.post('/login-admin', loginAdmin);

module.exports = router;

