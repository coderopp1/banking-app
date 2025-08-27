const db = require('../utils/db');

// exports.getHistory =  async (req, res) => {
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
// }
exports.getHistory = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const offset = (page - 1) * limit;

  const search = req.query.search || '';
  const fromDate = req.query.from; // "2025-01-01"
  const toDate = req.query.to;     // "2025-01-31"

  db.get(`SELECT id FROM accounts WHERE userId = ?`, [req.userId], (err, acc) => {
    if (err || !acc) return res.status(404).json({ error: 'Account not found' });

    let sql = `SELECT * FROM transactions WHERE accountId = ?`;
    let params = [acc.id];

    // Add date filters
    if (fromDate) {
      sql += ` AND date >= ?`;
      params.push(`${fromDate} 00:00:00`);
    }
    if (toDate) {
      sql += ` AND date <= ?`;
      params.push(`${toDate} 23:59:59`);
    }

    // Add search
    if (search) {
      sql += ` AND (description LIKE ? OR amount = ? OR date LIKE ?)`;
      params.push(`%${search}%`, search, `%${search}%`);
    }

    sql += ` ORDER BY date DESC LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    db.all(sql, params, (err, rows) => {
      if (err) return res.status(500).json({ error: 'Failed to fetch transactions' });

      // Count total (with same filters)
      let countSql = `SELECT count(*) as count FROM transactions WHERE accountId = ?`;
      let countParams = [acc.id];

      if (fromDate) {
        countSql += ` AND date >= ?`;
        countParams.push(`${fromDate} 00:00:00`);
      }
      if (toDate) {
        countSql += ` AND date <= ?`;
        countParams.push(`${toDate} 23:59:59`);
      }
      if (search) {
        countSql += ` AND (description LIKE ? OR amount = ? OR date LIKE ?)`;
        countParams.push(`%${search}%`, search, `%${search}%`);
      }

      db.get(countSql, countParams, (err2, countRow) => {
        res.json({
          transactions: rows,
          total: countRow.count,
          page,
          totalPages: Math.ceil(countRow.count / limit),
        });
      });
    });
  });
};
exports.transfer = async (req, res) => {
  const { toAccount, amount, description } = req.body;
  const amountNum = parseFloat(amount);

  if (!toAccount || !amount || isNaN(amountNum) || amountNum <= 0) {
    return res.status(400).json({ error: 'Invalid transfer data' });
  }

  db.serialize(() => {
    db.get(`SELECT id, balance FROM accounts WHERE userId = ?`, [req.userId], (err, fromAcc) => {
      if (err || !fromAcc) return res.status(400).json({ error: 'Source account not found' });

      if (fromAcc.balance < amountNum) {
        return res.status(400).json({ error: 'Insufficient funds' });
      }

      db.get(`SELECT id FROM accounts WHERE accountNumber = ?`, [toAccount], (err, toAcc) => {
        if (err || !toAcc) return res.status(400).json({ error: 'Destination account not found' });

        db.run(`BEGIN TRANSACTION`);

        // Debit
        db.run(`UPDATE accounts SET balance = balance - ? WHERE id = ?`, [amountNum, fromAcc.id], (err) => {
          if (err) return db.run(`ROLLBACK`, () => res.status(500).json({ error: 'Transfer failed' }));

          // Credit
          db.run(`UPDATE accounts SET balance = balance + ? WHERE id = ?`, [amountNum, toAcc.id], (err) => {
            if (err) return db.run(`ROLLBACK`, () => res.status(500).json({ error: 'Transfer failed' }));

            // Record transactions
            const now = new Date().toISOString();
            db.run(`INSERT INTO transactions (accountId, amount, type, description, date) VALUES (?, ?, ?, ?, ?)`,
              [fromAcc.id, amountNum, 'debit', description || `Transfer to ${toAccount}`, now]);

            db.run(`INSERT INTO transactions (accountId, amount, type, description, date) VALUES (?, ?, ?, ?, ?)`,
              [toAcc.id, amountNum, 'credit', description || `Transfer from ${fromAcc.accountNumber}`, now], () => {
                db.run(`COMMIT`, () => {
                  res.json({ message: 'Transfer successful' });
                });
              });
          });
        });
      });
    });
  });
}
