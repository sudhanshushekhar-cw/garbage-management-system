const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Collector = require('../models/Collector');
const Admin = require('../models/Admin');

// Generate JWT Token
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Register user
// @route   POST /api/auth/register-user
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { name, email, phone, password, pincode } = req.body;

    // Validation
    if (!name || !email || !phone || !password || !pincode) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Password validation
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      phone,
      passwordHash: password,
      pincode,
    });

    const token = generateToken(user._id, 'user');

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        pincode: user.pincode,
        role: user.role,
      },
    });
  } catch (error) {
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message).join(', ');
      return res.status(400).json({ message: messages });
    }
    // Handle duplicate key error (email already exists)
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Email already exists. Please use a different email.' });
    }
    // Handle other errors
    console.error('Registration error:', error);
    res.status(500).json({ 
      message: error.message || 'Registration failed. Please try again.' 
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login-user
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user._id, 'user');

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        pincode: user.pincode,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Login collector
// @route   POST /api/auth/login-collector
// @access  Public
const loginCollector = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    const collector = await Collector.findOne({ email });
    if (!collector) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await collector.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(collector._id, 'collector');

    res.json({
      token,
      collector: {
        id: collector._id,
        name: collector.name,
        email: collector.email,
        phone: collector.phone,
        assignedPincodes: collector.assignedPincodes,
        role: collector.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Login admin
// @route   POST /api/auth/login-admin
// @access  Public
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(admin._id, 'admin');

    res.json({
      token,
      admin: {
        id: admin._id,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Register collector
// @route   POST /api/auth/register-collector
// @access  Public
const registerCollector = async (req, res) => {
  try {
    const { name, email, phone, password, assignedPincodes } = req.body;

    // Validation
    if (!name || !email || !phone || !password || !assignedPincodes) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Convert pincodes string to array if needed
    let pincodesArray = assignedPincodes;
    if (typeof assignedPincodes === 'string') {
      pincodesArray = assignedPincodes.split(',').map(p => p.trim()).filter(p => p);
    }

    if (!Array.isArray(pincodesArray) || pincodesArray.length === 0) {
      return res.status(400).json({ message: 'Please provide at least one pincode' });
    }

    // Check if collector exists
    const collectorExists = await Collector.findOne({ email });
    if (collectorExists) {
      return res.status(400).json({ message: 'Collector already exists' });
    }

    // Password validation
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    // Create collector
    const collector = await Collector.create({
      name,
      email,
      phone,
      passwordHash: password,
      assignedPincodes: pincodesArray,
    });

    const token = generateToken(collector._id, 'collector');

    res.status(201).json({
      token,
      collector: {
        id: collector._id,
        name: collector.name,
        email: collector.email,
        phone: collector.phone,
        assignedPincodes: collector.assignedPincodes,
        role: collector.role,
      },
    });
  } catch (error) {
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message).join(', ');
      return res.status(400).json({ message: messages });
    }
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Email already exists. Please use a different email.' });
    }
    console.error('Collector registration error:', error);
    res.status(500).json({ 
      message: error.message || 'Registration failed. Please try again.' 
    });
  }
};

// @desc    Register admin
// @route   POST /api/auth/register-admin
// @access  Public (First admin only - can be restricted later)
const registerAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Check if admin exists (optional: allow first admin only)
    const adminExists = await Admin.findOne({ email });
    if (adminExists) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    // Password validation
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    // Create admin
    const admin = await Admin.create({
      email,
      passwordHash: password,
    });

    const token = generateToken(admin._id, 'admin');

    res.status(201).json({
      token,
      admin: {
        id: admin._id,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message).join(', ');
      return res.status(400).json({ message: messages });
    }
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Email already exists. Please use a different email.' });
    }
    console.error('Admin registration error:', error);
    res.status(500).json({ 
      message: error.message || 'Registration failed. Please try again.' 
    });
  }
};

module.exports = {
  registerUser,
  registerCollector,
  registerAdmin,
  loginUser,
  loginCollector,
  loginAdmin,
};

