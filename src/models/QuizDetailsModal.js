const pool = require("../db");

const QuizDetailsModal = {
  getQuizDetByID: async (quiz_det_id) => {
    try {
      const [rows] = await pool.query(
        `SELECT * FROM quiz_detail 
         WHERE quiz_det_id = ? and deleted='N'`,
        [quiz_det_id]
      );
      return rows.length ? rows[0] : null;
    } catch (error) {
      throw error;
    }
  },
  getQuizDetails: async (quiz_mas_id) => {
    try {
      const [rows] = await pool.query(
        `SELECT * FROM quiz_detail 
         WHERE quiz_mas_id = ? and deleted='N'`,
        [quiz_mas_id]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  },
  craeteQuizDetails: async (
    quiz_question,
    opt_a,
    opt_b,
    opt_c,
    opt_d,
    correct_ans,
    quiz_mas_id
  ) => {
    try {
      const [result] = await pool.query(
        `INSERT INTO quiz_detail 
        (quiz_question, opt_a, opt_b, opt_c, opt_d, correct_ans, quiz_mas_id) 
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [quiz_question, opt_a, opt_b, opt_c, opt_d, correct_ans, quiz_mas_id]
      );

      if (result.insertId) {
        return { quiz_det_id: result.insertId };
      }
      throw new Error("Failed to insert Quiz Details record.");
    } catch (err) {
      throw err;
    }
  },
  updateQuizDetails: async (
    quiz_det_id,
    quiz_question,
    opt_a,
    opt_b,
    opt_c,
    opt_d,
    correct_ans
  ) => {
    try {
      const [result] = await pool.query(
        `UPDATE quiz_detail 
        SET quiz_question = ?,
        opt_a = ?,
        opt_b = ?,
        opt_c = ?,
        opt_d = ?, 
        correct_ans = ? 
        WHERE quiz_det_id = ?`,
        [quiz_question, opt_a, opt_b, opt_c, opt_d, correct_ans, quiz_det_id]
      );
      return result.affectedRows === 1;
    } catch (err) {
      throw err;
    }
  },
  updateDeleted: async (quiz_det_id) => {
    try {
      const [result] = await pool.query(
        `UPDATE quiz_detail 
        SET deleted = 'Y'
        WHERE quiz_det_id = ?`,
        [quiz_det_id]
      );
      return result.affectedRows > 0;
    } catch (err) {
      throw err;
    }
  },
};

module.exports = QuizDetailsModal;
