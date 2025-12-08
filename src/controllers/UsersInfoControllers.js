const UsersInfoModal = require("../models/UsersInfoModal");
const { generateToken } = require("../utils/jwt");

const UsersInfoControllers = {
  getFilteredUsers: async (req, res) => {
    try {
      let { college_id, branch_id } = req.query;

      // If empty string → set to null
      college_id = college_id || null;
      branch_id = branch_id || null;

      const result = await UsersInfoModal.getFilteredUsers(
        college_id,
        branch_id
      );

      res.status(200).json(result);
    } catch (err) {
      res.status(500).json({
        success: false,
        error: "Failed to fetch filtered users",
        details: err.message,
      });
    }
  },

  getUsersByID: async (req, res) => {
    try {
      const { users_id } = req.query;
      const user = await UsersInfoModal.getUsersByID(users_id);
      res.status(200).json(user);
    } catch (err) {
      res
        .status(500)
        .json({ error: "Failed to get user", details: err.message });
    }
  },
  getDataByuserName: async (req, res) => {
    try {
      const { username, password } = req.query;
      if (!username && !password) {
        return res
          .status(400)
          .json({ message: "username and password are required", Status: 0 });
      }
      if (!username) {
        return res
          .status(400)
          .json({ message: "username is required", Status: 1 });
      }
      if (!password) {
        return res
          .status(400)
          .json({ message: "Password is required", Status: 2 });
      }

      const user = await UsersInfoModal.getDataByuserName(username);

      if (!user) {
        return res.status(404).json({ message: "User not found", Status: 3 });
      }

      if (user.password !== password) {
        return res
          .status(401)
          .json({ message: "Incorrect Password", Status: 4 });
      }

      // Prepare token payload
      const tokenPayload = {
        // userId: user.user_reg_id,
        username: user.username,
        // userType: user.user_type_id,
      };

      // Generate token (valid for 30 minutes)
      const token = generateToken(tokenPayload);

      // Approved user
      if (user.is_verified === 1) {
        return res.status(200).json({
          message: "Login successful",
          Status: 5,
          users_id: user.users_id,
          username: user.username,
          user_type_id: user.user_type_id,
          name: user.name,
          // token
          college_id: user.college_id,
          branch_id: user.branch_id,
        });
      }
      if (user.is_verified === 0) {
        return res.status(403).json({
          message: "User not verified",
          Status: 6,
        });
      }
      // Unauthorized user
    } catch (error) {
      res.status(500).json({
        error: "Failed to fetch password",
        details: error.message,
      });
    }
  },
  checkEmailExists: async (req, res) => {
    try {
      const { email } = req.params;
      const exists = await UsersInfoModal.checkEmailExists(email);

      res.status(200).json({
        exists: exists,
        message: exists ? "Email already exists" : "Email is available",
      });
    } catch (err) {
      res.status(500).json({
        exists: false,
        error: "Error checking email",
        details: err.message,
      });
    }
  },

  // Check if username exists
  checkUsernameExists: async (req, res) => {
    try {
      const { username } = req.params;
      const exists = await UsersInfoModal.checkUsernameExists(username);

      res.status(200).json({
        exists: exists,
        message: exists ? "Username already exists" : "Username is available",
      });
    } catch (err) {
      res.status(500).json({
        exists: false,
        error: "Error checking username",
        details: err.message,
      });
    }
  },
  createUsersInfo: async (req, res) => {
    try {
      let {
        name,
        email,
        username,
        password,
        contact_number,
        verificationCode,
        user_type_id,
        college_id,
        branch_id,
        usn_number,
      } = req.body;

      // Check if email already exists
      const emailExists = await UsersInfoModal.checkEmailExists(email);
      if (emailExists) {
        return res.status(400).json({
          success: false,
          message: "Email already exists",
        });
      }

      const inserted = await UsersInfoModal.createUsersInfo(
        name,
        email,
        username,
        password,
        contact_number,
        verificationCode,
        user_type_id,
        college_id,
        branch_id,
        usn_number
      );

      res.status(201).json({
        success: true,
        message: "Users Info created successfully",
        Status: 1,
        users_id: inserted.users_id,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        error: "Failed to create Users Info",
        details: err.message,
      });
    }
  },
};

module.exports = UsersInfoControllers;
