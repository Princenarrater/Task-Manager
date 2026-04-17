const express = require('express');
const { body } = require('express-validator');
const { signup, login, getMe, updateProfile, updatePreferences, getPreferences } = require('../controllers/authController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/auth/signup
// @desc    Register a new user
router.post(
  '/signup',
  [
    body('name', 'Name is required').notEmpty(),
    body('email', 'Please include a valid email').isEmail(),
    body('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
  ],
  signup
);

// @route   POST /api/auth/login
// @desc    Login user
router.post(
  '/login',
  [
    body('email', 'Please include a valid email').isEmail(),
    body('password', 'Password is required').notEmpty(),
  ],
  login
);

// @route   GET /api/auth/me
// @desc    Get current user
router.get('/me', authMiddleware, getMe);

// @route   PUT /api/auth/profile
// @desc    Update user profile
router.put('/profile', authMiddleware, updateProfile);

// @route   PUT /api/auth/preferences
// @desc    Update user preferences
router.put('/preferences', authMiddleware, updatePreferences);

// @route   GET /api/auth/preferences
// @desc    Get user preferences
router.get('/preferences', authMiddleware, getPreferences);

module.exports = router;

// @route   GET /api/auth/me
// @desc    Get current user
router.get('/me', authMiddleware, getMe);

module.exports = router;
