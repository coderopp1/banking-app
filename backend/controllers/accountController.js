// backend/controllers/accountController.js
const db = require('../utils/db');
const { hashPassword, comparePassword, signToken, verifyToken } = require('../utils/auth');

// Get account details (with user info)
exports.getAccount = (req, res) => {
  const userId = req.userId;

  const sql = `
    SELECT a.*, u.name, u.email 
    FROM accounts a
    JOIN users u ON a.userId = u.id
    WHERE a.userId = ?
  `;

  db.get(sql, [userId], (err, account) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Failed to fetch account' });
    }

    if (!account) {
      return res.status(404).json({ error: 'Account not found' });
    }

    res.json(account);
  });
};

// Update user profile (name & email)
exports.updateProfile = (req, res) => {
  const { name, email } = req.body;
  const userId = req.userId;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  const sql = `UPDATE users SET name = ?, email = ? WHERE id = ?`;

  db.run(sql, [name, email, userId], function (err) {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Profile update failed' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ message: 'Profile updated successfully' });
  });
};

exports.updatePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const userId = req.userId;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: 'Current and new password are required' });
  }

  db.get(`SELECT * FROM users WHERE id = ?`, [userId], async (err, user) => {
    if (err || !user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // ✅ Verify current password
    const isValid = await comparePassword(currentPassword, user.password);
    if (!isValid) {
      return res.status(400).json({ error: 'Current password is incorrect' });
    }

    // ✅ Validate new password
    const passwordError = validatePassword(newPassword);
    if (passwordError) {
      return res.status(400).json({ error: passwordError });
    }

    // ✅ Hash and update
    const hashed = await hashPassword(newPassword);
    db.run(`UPDATE users SET password = ? WHERE id = ?`, [hashed, userId], (err) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to update password' });
      }
      res.json({ message: 'Password updated successfully' });
    });
  });
};
// Reuse password validation
function validatePassword(password) {
  if (password.length < 8) return 'Password must be at least 8 characters.';
  if (!/[a-z]/.test(password)) return 'Password must contain a lowercase letter.';
  if (!/[A-Z]/.test(password)) return 'Password must contain an uppercase letter.';
  if (!/[0-9]/.test(password)) return 'Password must contain a number.';
  if (!/[!@#$%^&*]/.test(password)) return 'Password must contain a special character.';
  return '';
}