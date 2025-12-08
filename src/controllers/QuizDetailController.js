const QuizDetailsModal = require("../models/QuizDetailsModal");

const QuizMasterController = {
  getQuizDetByID: async (req, res) => {
    try {
      let { quiz_det_id } = req.query;
      const result = await QuizDetailsModal.getQuizDetByID(quiz_det_id);
      res.status(200).json(result);
    } catch (err) {
      res.status(500).json({
        success: false,
        error: "Failed to get Quiz Master ID",
        details: err.message,
      });
    }
  },
  getQuizDetails: async (req, res) => {
    try {
      let { quiz_mas_id } = req.query;
      const result = await QuizDetailsModal.getQuizDetails(quiz_mas_id);
      res.status(200).json(result);
    } catch (err) {
      res.status(500).json({
        success: false,
        error: "Failed to get Quiz Master ID",
        details: err.message,
      });
    }
  },
  craeteQuizDetails: async (req, res) => {
    try {
      let {
        quiz_question,
        opt_a,
        opt_b,
        opt_c,
        opt_d,
        correct_ans,
        quiz_mas_id,
      } = req.body;

      const inserted = await QuizDetailsModal.craeteQuizDetails(
        quiz_question,
        opt_a,
        opt_b,
        opt_c,
        opt_d,
        correct_ans,
        quiz_mas_id
      );

      res.status(201).json({
        success: true,
        message: "Quiz Details created successfully",
        Status: 1,
        users_id: inserted.users_id,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        error: "Failed to create Quiz Details",
        details: err.message,
      });
    }
  },
  updateQuizDetails: async (req, res) => {
    try {
      let { quiz_det_id } = req.query;
      const { quiz_question, opt_a, opt_b, opt_c, opt_d, correct_ans } =
        req.body;
      if (!quiz_det_id) {
        return res
          .status(400)
          .json({ message: "quiz_det_id is required in query" });
      }
      quiz_det_id = parseInt(quiz_det_id);
      const updated = await QuizDetailsModal.updateQuizDetails(
        quiz_det_id,
        quiz_question,
        opt_a,
        opt_b,
        opt_c,
        opt_d,
        correct_ans
      );
      if (!updated) {
        return res
          .status(404)
          .json({ message: "Quiz Details record not found" });
      }
      res.json({
        message: "Quiz Details record updated successfully",
        Status: 1,
      });
    } catch (err) {
      res.status(500).json({
        error: "Failed to update Quiz Details record",
        details: err.message,
      });
    }
  },
  updateDeleted: async (req, res) => {
    try {
      let { quiz_det_id } = req.query;

      if (!quiz_det_id) {
        return res
          .status(400)
          .json({ message: "props_docs_id is required in query" });
      }
      quiz_det_id = parseInt(quiz_det_id);
      const updated = await QuizDetailsModal.updateDeleted(quiz_det_id);
      if (!updated) {
        return res
          .status(404)
          .json({ message: "Quiz Details record not found" });
      }
      res.json({
        message: "Quiz Details record updated successfully",
        Status: 1,
      });
    } catch (err) {
      res.status(500).json({
        error: "Failed to update Quiz Details record",
        details: err.message,
      });
    }
  },
};

module.exports = QuizMasterController;
