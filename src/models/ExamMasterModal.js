const pool = require("../db");

const ExamMasterModal = {
  getExamDetails: async (users_id, college_id, branch_id) => {
    try {
      const [rows] = await pool.query(
        `SELECT em.exam_mas_id, em.course_id, c.course_name, em.exam_date
         FROM exam_mast em
         INNER JOIN courses c ON c.course_id = em.course_id
         WHERE em.users_id = ? AND em.college_id = ? AND em.branch_id = ?`,
        [users_id, college_id, branch_id]
      );

      return { success: true, total: rows.length, data: rows };
    } catch (err) {
      throw err;
    }
  },

  getStudentExamResults: async (course_id, college_id, branch_id) => {
    try {
      const [rows] = await pool.query(
        `SELECT 
            ui.users_id,
            ui.name,
            em.exam_mas_id,
            COUNT(ed.exam_det_id) AS total_questions,
            SUM(CASE WHEN ed.select_opt = qd.correct_ans THEN 1 ELSE 0 END) AS correct_answers,
            SUM(CASE WHEN ed.select_opt != qd.correct_ans THEN 1 ELSE 0 END) AS wrong_answers,
            ROUND(
                (SUM(CASE WHEN ed.select_opt = qd.correct_ans THEN 1 ELSE 0 END) * 100.0) 
                / COUNT(ed.exam_det_id), 2
            ) AS percentage
        FROM exam_mast em
        INNER JOIN users_info ui ON em.users_id = ui.users_id
        INNER JOIN exam_det ed ON em.exam_mas_id = ed.exam_mas_id
        INNER JOIN quiz_detail qd ON ed.quiz_det_id = qd.quiz_det_id
        WHERE em.course_id = ?
          AND em.college_id = ?
          AND em.branch_id = ?
        GROUP BY ui.users_id, ui.name, em.exam_mas_id
        ORDER BY ui.name`,
        [course_id, college_id, branch_id]
      );

      return { success: true, total: rows.length, data: rows };
    } catch (error) {
      throw error;
    }
  },

  getDistinctCourseNameofExam: (college_id, branch_id) => {
    try {
      return pool.query(
        `SELECT DISTINCT em.course_id, c.course_name
         FROM exam_mast em
         INNER JOIN courses c ON c.course_id = em.course_id
         WHERE em.college_id = ? AND em.branch_id = ?`,
        [college_id, branch_id]
      );
    } catch (err) {
      throw err;
    }
  },

  createExamMaster: async (users_id, college_id, branch_id, course_id) => {
    try {
      const [result] = await pool.query(
        "INSERT INTO exam_mast (users_id, college_id, branch_id, course_id) VALUES (?, ?, ?, ?)",
        [users_id, college_id, branch_id, course_id]
      );

      if (result.insertId) {
        return { exam_mas_id: result.insertId };
      }

      throw new Error("Failed to insert Exam Master record.");
    } catch (err) {
      throw err;
    }
  },
};

module.exports = ExamMasterModal;
