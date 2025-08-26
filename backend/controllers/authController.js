const db = require("../utils/db");
const {
  signToken,
  verifyToken,
  hashPassword,
  comparePassword,
} = require("../utils/auth");
const sendEmail = require("../utils/sendEmail");

// backend/controllers/authController.js

// In-memory store: token → userId
const passwordResetTokens = new Map();

// POST /api/auth/forgot-password
exports.forgotPassword = (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  db.get(`SELECT * FROM users WHERE email = ?`, [email], async (err, user) => {
    if (err || !user) {
      // Don't reveal user existence
      return res.json({
        message: "If your email is registered, you will receive a reset link.",
      });
    }

    try {
      // ✅ Generate token with { id: user.id }
      const resetToken = signToken({ id: user.id }, "1h"); // Valid for 1 hour

      // ✅ Store: token → userId (not userId → token)
      passwordResetTokens.set(resetToken, user.id);

      const resetUrl = `${process.env.BASE_URL}/reset-password?token=${resetToken}`;

      // Send email
      await sendEmail({
        to: email,
        subject: "Password Reset Request",
        html: `
          <h2>Password Reset</h2>
          <p>You requested a password reset for your account.</p>
          <p>Click the link below to reset your password:</p>
          <a href="${resetUrl}" target="_blank">${resetUrl}</a>
          <p>This link expires in 1 hour.</p>
        `,
      });

      console.log("Password reset email sent to:", email);
      res.json({
        message: "If your email is registered, you will receive a reset link.",
      });
    } catch (err) {
      console.error("Error in forgotPassword:", err);
      res.status(500).json({ error: "Failed to process request" });
    }
  });
};
// POST /api/auth/reset-password
exports.resetPassword = async (req, res) => {
  const { token, newPassword } = req.body;

  if (!token || !newPassword) {
    return res
      .status(400)
      .json({ error: "Token and new password are required" });
  }

  // ✅ Verify the token first
  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(400).json({ error: "Invalid or expired token" });
  }

  // ✅ Check if token exists in our store
  const userId = passwordResetTokens.get(token);
  if (!userId) {
    return res.status(400).json({ error: "Invalid or expired token" });
  }

  // ✅ Validate password strength
  const passwordError = validatePassword(newPassword);
  if (passwordError) {
    return res.status(400).json({ error: passwordError });
  }

  // ✅ Hash and update password
  const hashed = await hashPassword(newPassword);

  db.run(
    `UPDATE users SET password = ? WHERE id = ?`,
    [hashed, userId],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Failed to update password" });
      }

      // ✅ Security: Delete token after use (one-time use)
      passwordResetTokens.delete(token);

      res.json({ message: "Password has been reset successfully!" });
    }
  );
};

// Password validation helper
function validatePassword(password) {
  if (password.length < 8) return "Password must be at least 8 characters.";
  if (!/[a-z]/.test(password))
    return "Password must contain a lowercase letter.";
  if (!/[A-Z]/.test(password))
    return "Password must contain an uppercase letter.";
  if (!/[0-9]/.test(password)) return "Password must contain a number.";
  if (!/[!@#$%^&*]/.test(password))
    return "Password must contain a special character.";
  return "";
}

// exports.register = async (req, res) => {
//   const { name, email, password } = req.body;

//   if (!name || !email || !password) {
//     return res.status(400).json({ error: "All fields are required" });
//   }

//   try {
//     const hashed = await hashPassword(password);
//     db.run(
//       `INSERT INTO users (name, email, password) VALUES (?, ?, ?)`,
//       [name, email, hashed],
//       function (err) {
//         if (err) {
//           return res.status(400).json({ error: "User already exists" });
//         }

//         // Create account
//         const accountNumber = "ACC" + Date.now();
//         db.run(
//           `INSERT INTO accounts (userId, accountNumber, balance) VALUES (?, ?, ?)`,
//           [this.lastID, accountNumber, 1000], // Initial balance
//           () => {
//             const token = signToken(this.lastID);
//             res.status(201).json({ token, userId: this.lastID });
//           }
//         );
//       }
//     );
//   } catch (err) {
//     res.status(500).json({ error: "Server error" });
//   }
// };

// backend/controllers/authController.js

exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const hashed = await hashPassword(password);

    db.run(
      `INSERT INTO users (name, email, password) VALUES (?, ?, ?)`,
      [name, email, hashed],
      function (err) {
        if (err) {
          return res.status(400).json({ error: 'User already exists' });
        }

        // Get the new user ID
        const userId = this.lastID;

        // Create account
        const accountNumber = 'ACC' + Date.now();
        db.run(
          `INSERT INTO accounts (userId, accountNumber, balance) VALUES (?, ?, ?)`,
          [userId, accountNumber, 1000],
          async () => {
            // ✅ Generate JWT token
            const token = signToken(userId);

            // ✅ Send welcome email
            try {
              await sendEmail({
                to: email,
                subject: 'Welcome to MyBank!',
                html: `
                  <h2>Welcome, ${name}!</h2>
                  <p>Thank you for registering with <strong>MyBank</strong>.</p>
                  <p>Your account has been created successfully. You can now:</p>
                  <ul>
                    <li>Track your spending</li>
                    <li>Set budgets</li>
                    <li>Transfer money securely</li>
                  </ul>
                  <p>Log in to your account and start managing your finances today!</p>
                  <br>
                  <p><em>Best regards,<br>The MyBank Team</em></p>
                `,
              });
              console.log('Welcome email sent to:', email);
            } catch (emailErr) {
              console.error('Failed to send welcome email:', emailErr);
              // Don't block registration if email fails
            }

            // ✅ Respond to client
            res.status(201).json({ token, userId });
          }
        );
      }
    );
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ error: 'Server error during registration' });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  db.get(`SELECT * FROM users WHERE email = ?`, [email], async (err, user) => {
    if (err || !user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const isValid = await comparePassword(password, user.password);
    if (!isValid) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = signToken(user.id);
    res.json({ token, userId: user.id });
  });
};
