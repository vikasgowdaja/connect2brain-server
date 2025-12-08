const pool = require("../db");

const CoursesModal = {
  getAllCoursesNames: async (college_id, branch_id) => {
    try {
      const [rows] = await pool.query(
        "SELECT * FROM courses where college_id=? and branch_id=?;",
        [college_id, branch_id]
      );
      return rows;
    } catch (err) {
      throw err;
    }
  },
  getAllCourseByClgIDBranchID: async (college_id, branch_id, users_id) => {
    try {
      const [rows] = await pool.query(
        `SELECT 
         qm.course_id, 
         c.course_name
       FROM 
         quiz_master qm
       INNER JOIN 
         courses c 
         ON c.course_id = qm.course_id
       WHERE 
         qm.college_id = ? 
         AND qm.branch_id = ?
         and qm.rdy_fr_quiz=1
         AND qm.course_id NOT IN (
           SELECT course_id 
           FROM exam_mast 
           WHERE college_id = ? 
             AND branch_id = ?
             and users_id=?
         );`,
        [college_id, branch_id, college_id, branch_id, users_id]
      );
      return rows;
    } catch (err) {
      throw err;
    }
  },
  CreateCourses: async (courseName, college_id, branch_id) => {
    try {
      const [result] = await pool.query(
        "INSERT INTO courses (course_name,college_id,branch_id) VALUES (?,?,?);",
        [courseName, college_id, branch_id]
      );
      return result.insertId;
    } catch (err) {
      throw err;
    }
  },
};

module.exports = CoursesModal;
