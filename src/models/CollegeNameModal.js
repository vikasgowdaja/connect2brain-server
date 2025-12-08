const pool = require("../db");

const CollegeNameModal = {
  getAllCollegeNames: async () => {
    try {
      const [rows] = await pool.query("SELECT * FROM college_name;");
      return rows;
    } catch (err) {
      throw err;
    }
  },
  createCollegeName: async (collegeName, collegeCode) => {
    try {
      const [result] = await pool.query(
        "INSERT INTO college_name (college_name,college_code) VALUES (?,?);",
        [collegeName, collegeCode]
      );
      return result.insertId;
    } catch (err) {
      throw err;
    }
  },
};

module.exports = CollegeNameModal;
