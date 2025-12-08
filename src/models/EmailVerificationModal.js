// models/EmailVerificationModal.js
const pool = require("../db");

const EmailVerificationModal = {
  // Create verification record
  createVerification: async (email, verification_code) => {
    try {
      // First, delete any existing verification for this email
      await pool.query(
        `DELETE FROM email_verifications WHERE email = ?`,
        [email]
      );

      // Insert new verification record
      const [result] = await pool.query(
        `INSERT INTO email_verifications 
        (email, verification_code, created_at, expires_at) 
        VALUES (?, ?, NOW(), DATE_ADD(NOW(), INTERVAL 10 MINUTE))`,
        [email, verification_code]
      );

      return { verification_id: result.insertId };
    } catch (err) {
      throw err;
    }
  },

  // Verify the code
  verifyCode: async (email, verification_code) => {
    try {
      const [rows] = await pool.query(
        `SELECT * FROM email_verifications 
        WHERE email = ? AND verification_code = ? AND expires_at > NOW() AND is_used = 0`,
        [email, verification_code]
      );

      if (rows.length > 0) {
        // Mark as used
        await pool.query(
          `UPDATE email_verifications SET is_used = 1 WHERE email = ? AND verification_code = ?`,
          [email, verification_code]
        );
        return true;
      }
      return false;
    } catch (err) {
      throw err;
    }
  },

  // Check if email is already verified
  isEmailVerified: async (email) => {
    try {
      const [rows] = await pool.query(
        `SELECT * FROM email_verifications 
        WHERE email = ? AND is_used = 1`,
        [email]
      );
      return rows.length > 0;
    } catch (err) {
      throw err;
    }
  },

  // Clean up expired verifications
  cleanupExpired: async () => {
    try {
      await pool.query(
        `DELETE FROM email_verifications WHERE expires_at < NOW()`
      );
    } catch (err) {
      throw err;
    }
  }
};

module.exports = EmailVerificationModal;