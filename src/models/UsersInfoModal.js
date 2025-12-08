// models/UsersInfoModal.js (Updated)
const pool = require("../db");
const EmailVerificationModal = require("./EmailVerificationModal");

const UsersInfoModal = {
  getFilteredUsers: async (college_id, branch_id) => {
    try {
      const [rows] = await pool.query(
        `SELECT users_id, name, email, username, contact_number, created_at,
              is_verified, user_type_id, college_id, branch_id, usn_number
       FROM users_info
       WHERE ( ? IS NULL OR college_id = ? )
         AND ( ? IS NULL OR branch_id = ? )`,
        [college_id, college_id, branch_id, branch_id]
      );

      return { success: true, total: rows.length, data: rows };
    } catch (err) {
      throw err;
    }
  },
  getUsersByID: async (users_id) => {
    try {
      const [rows] = await pool.query(
        `select ui.*,c.college_name,b.branch_name,ut.user_types
from users_info ui inner join 
college_name c on c.college_id=ui.college_id
inner join branch_name b on b.branch_id=ui.branch_id
inner join user_type ut on ut.user_type_id=ui.user_type_id
where ui.users_id = ?`,
        [users_id]
      );
      return rows.length > 0 ? rows[0] : null;
    } catch (error) {
      throw error;
    }
  },
  getDataByuserName: async (username) => {
    try {
      const [rows] = await pool.query(
        `select * from users_info WHERE username = ?`,
        [username]
      );
      return rows.length > 0 ? rows[0] : null;
    } catch (error) {
      throw error;
    }
  },
  checkEmailExists: async (email) => {
    try {
      const [rows] = await pool.query(
        `SELECT * FROM users_info WHERE email = ?`,
        [email]
      );
      return rows.length > 0;
    } catch (err) {
      throw err;
    }
  },

  // Check if username already exists
  checkUsernameExists: async (username) => {
    try {
      const [rows] = await pool.query(
        `SELECT * FROM users_info WHERE username = ?`,
        [username]
      );
      return rows.length > 0;
    } catch (err) {
      throw err;
    }
  },
  createUsersInfo: async (
    name,
    email,
    username,
    password,
    contact_number,
    verification_code = null,
    user_type_id,
    college_id,
    branch_id,
    usn_number
  ) => {
    try {
      // If verification code is provided, verify it first
      if (verification_code) {
        const isVerified = await EmailVerificationModal.verifyCode(
          email,
          verification_code
        );
        if (!isVerified) {
          throw new Error("Invalid or expired verification code");
        }
      }

      const [result] = await pool.query(
        `INSERT INTO users_info 
        (name, email, username, password, contact_number, is_verified, user_type_id, college_id, branch_id, usn_number) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          name,
          email,
          username,
          password,
          contact_number,
          verification_code ? 1 : 0,
          user_type_id,
          college_id,
          branch_id,
          usn_number,
        ]
      );

      if (result.insertId) {
        return { users_id: result.insertId };
      }
      throw new Error("Failed to insert Users Info record.");
    } catch (err) {
      throw err;
    }
  },

  // Check if email already exists
  checkEmailExists: async (email) => {
    try {
      const [rows] = await pool.query(
        `SELECT * FROM users_info WHERE email = ?`,
        [email]
      );
      return rows.length > 0;
    } catch (err) {
      throw err;
    }
  },
};

module.exports = UsersInfoModal;
