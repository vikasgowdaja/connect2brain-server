// controllers/UsersInfoControllers.js (Updated)
const ExamDetailModal = require("../models/ExamDetailModal");

const ExamDetailController = {
  getExamDetailsByExamMastID: async (req, res) => {
    try {
      let { exam_mas_id } = req.query;
      const result = await ExamDetailModal.getExamDetailsByExamMastID(
        exam_mas_id
      );
      res.status(200).json(result);
    } catch (err) {
      res.status(500).json({
        success: false,
        error: "Failed to get Exam Details by Exam Master ID",
        details: err.message,
      });
    }
  },
  createExamDetails: async (req, res) => {
    try {
      let { exam_mas_id, quiz_det_id, select_opt } = req.body;

      const inserted = await ExamDetailModal.createExamDetails(
        exam_mas_id,
        quiz_det_id,
        select_opt
      );

      res.status(201).json({
        success: true,
        message: "Exam Detail created successfully",
        Status: 1,
        exam_det_id: inserted.exam_det_id,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        error: "Failed to create Exam Detail",
        details: err.message,
      });
    }
  },
};

module.exports = ExamDetailController;
