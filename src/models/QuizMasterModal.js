const pool = require("../db");

const QuizMasterModal = {
  getQuizMastID: async (college_id, branch_id, course_id) => {
    try {
      const [rows] = await pool.query(
        `SELECT quiz_mas_id,rdy_fr_quiz FROM quiz_master 
         WHERE college_id = ? AND branch_id = ? and course_id = ?`,
        [college_id, branch_id, course_id]
      );
      return rows.length
        ? { quiz_mas_id: rows[0].quiz_mas_id, rdy_fr_quiz: rows[0].rdy_fr_quiz }
        : { quiz_mas_id: null, rdy_fr_quiz: null };
    } catch (error) {
      throw error;
    }
  },
  craeteQuizMaster: async (college_id, branch_id, users_id, course_id) => {
    try {
      const [result] = await pool.query(
        `INSERT INTO quiz_master 
        (college_id, branch_id, users_id,course_id)
        VALUES (?, ?, ?, ?)`,
        [college_id, branch_id, users_id, course_id]
      );

      if (result.insertId) {
        return { quiz_mas_id: result.insertId };
      }
      throw new Error("Failed to insert Quiz Master record.");
    } catch (err) {
      throw err;
    }
  },
  updateRadyForQuiz: async (quiz_mas_id) => {
    try {
      const [result] = await pool.query(
        `UPDATE quiz_master 
          SET rdy_fr_quiz = 1
          WHERE quiz_mas_id = ?`,
        [quiz_mas_id]
      );
      return result.affectedRows > 0;
    } catch (err) {
      throw err;
    }
  },
};

module.exports = QuizMasterModal;
