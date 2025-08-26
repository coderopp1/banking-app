
// const express = require('express');
// const router = express.Router();
// const { register, login } = require('../controllers/authController');
// // Register
// router.post('/register', register);
// // Login
// router.post('/login', login );
// module.exports = router;

// backend/routes/auth.js
const express = require('express');
const router = express.Router();

const { register, login, forgotPassword, resetPassword } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);

// Forgot Password
router.post('/forgot-password', forgotPassword);

// Reset Password
router.post('/reset-password', resetPassword);

module.exports = router;