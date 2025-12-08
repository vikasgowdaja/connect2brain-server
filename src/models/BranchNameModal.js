const pool = require("../db");

const BranchNameModal = {
  getBranchByCollegeID: async (college_id) => {
    try {
      const [rows] = await pool.query(
        "select * from branch_name where college_id= ?",
        [college_id]
      );
      return rows;
    } catch (err) {
      throw err;
    }
  },

  createBranchName: async (branchName, collegeID) => {
    try {
      const [result] = await pool.query(
        "INSERT INTO branch_name (branch_name, college_id) VALUES (?, ?)",
        [branchName, collegeID]
      );
      return { id: result.insertId, branchName, collegeID };
    } catch (err) {
      throw err;
    }
  },
};

module.exports = BranchNameModal;
