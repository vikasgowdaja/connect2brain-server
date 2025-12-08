// controllers/UsersInfoControllers.js (Updated)
const QuizMasterModal = require("../models/QuizMasterModal");

const QuizMasterController = {
  getQuizMastID: async (req, res) => {
    try {
      let { college_id, branch_id, course_id } = req.query;
      const result = await QuizMasterModal.getQuizMastID(
        college_id,
        branch_id,
        course_id
      );
      res.status(200).json(result);
    } catch (err) {
      res.status(500).json({
        success: false,
        error: "Failed to get Quiz Master ID",
        details: err.message,
      });
    }
  },

  craeteQuizMaster: async (req, res) => {
    try {
      let { college_id, branch_id, users_id, course_id } = req.body;

      const inserted = await QuizMasterModal.craeteQuizMaster(
        college_id,
        branch_id,
        users_id,
        course_id
      );

      res.status(201).json({
        success: true,
        message: "Quiz Master created successfully",
        Status: 1,
        quiz_mas_id: inserted.quiz_mas_id,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        error: "Failed to create Quiz Master",
        details: err.message,
      });
    }
  },
  updateRadyForQuiz: async (req, res) => {
    try {
      let { quiz_mas_id } = req.query;

      if (!quiz_mas_id) {
        return res
          .status(400)
          .json({ message: "quiz_mas_id is required in query" });
      }
      quiz_mas_id = parseInt(quiz_mas_id);
      const updated = await QuizMasterModal.updateRadyForQuiz(quiz_mas_id);
      if (!updated) {
        return res
          .status(404)
          .json({ message: "Quiz Master record not found" });
      }
      res.json({
        message: "Quiz Master record updated successfully",
        Status: 1,
      });
    } catch (err) {
      res.status(500).json({
        error: "Failed to update Quiz Master record",
        details: err.message,
      });
    }
  },
};

module.exports = QuizMasterController;
