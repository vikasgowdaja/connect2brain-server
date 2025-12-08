const ExamMasterModal = require("../models/ExamMasterModal");

const ExamMasterController = {
  getExamDetails: async (req, res) => {
    try {
      const { users_id, college_id, branch_id } = req.query;

      if (!users_id || !college_id || !branch_id) {
        return res.status(400).json({
          success: false,
          message: "users_id, college_id, and branch_id are required",
        });
      }

      const result = await ExamMasterModal.getExamDetails(
        users_id,
        college_id,
        branch_id
      );

      res.status(200).json(result);
    } catch (err) {
      res.status(500).json({
        success: false,
        error: "Failed to get Exam Details",
        details: err.message,
      });
    }
  },

  getStudentExamResults: async (req, res) => {
    try {
      const { course_id, college_id, branch_id } = req.query;

      // Correct validation
      if (!course_id || !college_id || !branch_id) {
        return res.status(400).json({
          success: false,
          message: "course_id, college_id, and branch_id are required",
        });
      }

      const result = await ExamMasterModal.getStudentExamResults(
        course_id,
        college_id,
        branch_id
      );

      res.status(200).json(result);
    } catch (err) {
      res.status(500).json({
        success: false,
        error: "Failed to get Exam Results",
        details: err.message,
      });
    }
  },

  getDistinctCourseNameofExam: async (req, res) => {
    try {
      const { college_id, branch_id } = req.query;

      const result = await ExamMasterModal.getDistinctCourseNameofExam(
        college_id,
        branch_id
      );

      res.status(200).json(result);
    } catch (err) {
      res.status(500).json({
        success: false,
        error: "Failed to get Distinct Course List",
        details: err.message,
      });
    }
  },

  createExamMaster: async (req, res) => {
    try {
      const { users_id, college_id, branch_id, course_id } = req.body;

      const inserted = await ExamMasterModal.createExamMaster(
        users_id,
        college_id,
        branch_id,
        course_id
      );

      res.status(201).json({
        success: true,
        message: "Exam Master created successfully",
        Status: 1,
        exam_mas_id: inserted.exam_mas_id,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        error: "Failed to create Exam Master",
        details: err.message,
      });
    }
  },
};

module.exports = ExamMasterController;
