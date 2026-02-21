const express = require('express');
const router = express.Router();
const {
    registerUser,
    loginUser,
    getMe,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Public route to register student
router.post('/register', registerUser);

// Public route to login student/admin
router.post('/login', loginUser);

// Private route to get user details
router.get('/me', protect, getMe);

module.exports = router;
