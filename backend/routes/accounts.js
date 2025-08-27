// const express = require('express');
// const db = require('../utils/db');
// const { verifyToken } = require('../utils/auth');

// const router = express.Router();

// // Middleware to authenticate token
// router.use((req, res, next) => {
//   const token = req.headers['authorization']?.split(' ')[1];
//   if (!token) return res.status(401).json({ error: 'Access denied' });

//   const decoded = verifyToken(token);
//   if (!decoded) return res.status(401).json({ error: 'Invalid token' });

//   req.userId = decoded.id;
//   next();
// });

// // Get account details
// router.get('/', (req, res) => {
//   db.get(
//     `SELECT a.*, u.name, u.email 
//      FROM accounts a
//      JOIN users u ON a.userId = u.id
//      WHERE a.userId = ?`,
//     [req.userId],
//     (err, account) => {
//       if (err || !account) return res.status(500).json({ error: 'Account not found' });
//       res.json(account);
//     }
//   );
// });

// // Update profile
// router.put('/profile', (req, res) => {
//   const { name, email } = req.body;
//   if (!name || !email) return res.status(400).json({ error: 'Name and email required' });

//   db.run(`UPDATE users SET name = ?, email = ? WHERE id = ?`, [name, email, req.userId], function (err) {
//     if (err) return res.status(500).json({ error: 'Update failed' });
//     res.json({ message: 'Profile updated' });
//   });
// });

// module.exports = router;

// backend/routes/accounts.js
const express = require('express');
const router = express.Router();
const { updatePassword } = require('../controllers/accountController');
const { getAccount, updateProfile } = require('../controllers/accountController');
const { authenticateToken } = require('../middleware/authMiddleware');


// Apply authentication middleware to all routes in this file
router.use(authenticateToken);

// GET /api/accounts - Get account details
router.get('/', getAccount);

// PUT /api/accounts/profile - Update profile
router.put('/profile', updateProfile);

router.put('/password', authenticateToken, updatePassword);

module.exports = router;