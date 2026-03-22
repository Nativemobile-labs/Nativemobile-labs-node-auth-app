const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// CORRECT: All middleware functions have next parameter
router.use((req, res, next) => {
    console.log(`Auth route hit: ${req.method} ${req.url}`);
    next(); // Don't forget to call next()
});

// Test route
router.get('/test', (req, res) => {
    res.json({
        success: true,
        message: 'Auth routes working!'
    });
});

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected route
router.get('/me', protect, getMe);  // protect middleware has next parameter

// Base route
router.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Auth API is working',
        endpoints: {
            register: 'POST /api/auth/register',
            login: 'POST /api/auth/login',
            profile: 'GET /api/auth/me',
            test: 'GET /api/auth/test'
        }
    });
});

module.exports = router;