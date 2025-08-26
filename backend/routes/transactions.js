// const express = require('express');
// const db = require('../utils/db');
// const { verifyToken } = require('../utils/auth');

// const router = express.Router();

// router.use((req, res, next) => {
//   const token = req.headers['authorization']?.split(' ')[1];
//   if (!token) return res.status(401).json({ error: 'Access denied' });

//   const decoded = verifyToken(token);
//   if (!decoded) return res.status(401).json({ error: 'Invalid token' });

//   req.userId = decoded.id;
//   next();
// });

// // Get transaction history with pagination
// router.get('/history', (req, res) => {
//   const page = parseInt(req.query.page) || 1;
//   const limit = parseInt(req.query.limit) || 10;
//   const offset = (page - 1) * limit;

//   const search = req.query.search || '';

//   db.get(`SELECT id FROM accounts WHERE userId = ?`, [req.userId], (err, acc) => {
//     if (err || !acc) return res.status(404).json({ error: 'Account not found' });

//     let sql = `SELECT * FROM transactions WHERE accountId = ?`;
//     let params = [acc.id];

//     if (search) {
//       sql += ` AND (description LIKE ? OR amount = ? OR date LIKE ?)`;
//       params.push(`%${search}%`, search, `%${search}%`);
//     }

//     sql += ` ORDER BY date DESC LIMIT ? OFFSET ?`;
//     params.push(limit, offset);

//     db.all(sql, params, (err, rows) => {
//       if (err) return res.status(500).json({ error: 'Failed to fetch transactions' });

//       db.get(`SELECT count(*) as count FROM transactions WHERE accountId = ?` + (search ? ` AND (description LIKE ? OR amount = ? OR date LIKE ?)` : ''), 
//         search ? [...[acc.id], `%${search}%`, search, `%${search}%`] : [acc.id], 
//         (err2, countRow) => {
//           res.json({
//             transactions: rows,
//             total: countRow.count,
//             page,
//             totalPages: Math.ceil(countRow.count / limit)
//           });
//         });
//     });
//   });
// });

// // Transfer funds
// router.post('/transfer', (req, res) => {
//   const { toAccount, amount, description } = req.body;
//   const amountNum = parseFloat(amount);

//   if (!toAccount || !amount || isNaN(amountNum) || amountNum <= 0) {
//     return res.status(400).json({ error: 'Invalid transfer data' });
//   }

//   db.serialize(() => {
//     db.get(`SELECT id, balance FROM accounts WHERE userId = ?`, [req.userId], (err, fromAcc) => {
//       if (err || !fromAcc) return res.status(400).json({ error: 'Source account not found' });

//       if (fromAcc.balance < amountNum) {
//         return res.status(400).json({ error: 'Insufficient funds' });
//       }

//       db.get(`SELECT id FROM accounts WHERE accountNumber = ?`, [toAccount], (err, toAcc) => {
//         if (err || !toAcc) return res.status(400).json({ error: 'Destination account not found' });

//         db.run(`BEGIN TRANSACTION`);

//         // Debit
//         db.run(`UPDATE accounts SET balance = balance - ? WHERE id = ?`, [amountNum, fromAcc.id], (err) => {
//           if (err) return db.run(`ROLLBACK`, () => res.status(500).json({ error: 'Transfer failed' }));

//           // Credit
//           db.run(`UPDATE accounts SET balance = balance + ? WHERE id = ?`, [amountNum, toAcc.id], (err) => {
//             if (err) return db.run(`ROLLBACK`, () => res.status(500).json({ error: 'Transfer failed' }));

//             // Record transactions
//             const now = new Date().toISOString();
//             db.run(`INSERT INTO transactions (accountId, amount, type, description, date) VALUES (?, ?, ?, ?, ?)`,
//               [fromAcc.id, amountNum, 'debit', description || `Transfer to ${toAccount}`, now]);

//             db.run(`INSERT INTO transactions (accountId, amount, type, description, date) VALUES (?, ?, ?, ?, ?)`,
//               [toAcc.id, amountNum, 'credit', description || `Transfer from ${fromAcc.accountNumber}`, now], () => {
//                 db.run(`COMMIT`, () => {
//                   res.json({ message: 'Transfer successful' });
//                 });
//               });
//           });
//         });
//       });
//     });
//   });
// });

// module.exports = router;


const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/authMiddleware');
const {getHistory,transfer}=require('../controllers/transactionControllers')

router.use(authenticateToken);

// Get transaction history with pagination
router.get('/history', getHistory)
// Transfer funds
router.post('/transfer', transfer);
module.exports = router;