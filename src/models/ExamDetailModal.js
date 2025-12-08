const pool = require("../db");

const ExamDetailModal = {
  getExamDetailsByExamMastID: async (exam_mas_id) => {
    try {
      const [rows] = await pool.query(
        `SELECT * FROM exam_det 
         WHERE exam_mas_id = ?`,
        [exam_mas_id]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  },
  createExamDetails: async (exam_mas_id, quiz_det_id, select_opt) => {
    try {
      const [result] = await pool.query(
        "INSERT INTO exam_det(exam_mas_id, quiz_det_id, select_opt) VALUES ( ?, ?,?)",
        [exam_mas_id, quiz_det_id, select_opt]
      );
      if (result.insertId) {
        return { exam_det_id: result.insertId };
      }
      throw new Error("Failed to insert Exam Master record.");
    } catch (err) {
      throw err;
    }
  },
};

module.exports = ExamDetailModal;
