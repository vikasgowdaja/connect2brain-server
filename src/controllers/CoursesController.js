const CoursesModal = require("../models/CoursesModal");

const CoursesController = {
  getAllCoursesNames: async (req, res) => {
    try {
      const { college_id, branch_id } = req.query;
      const rows = await CoursesModal.getAllCoursesNames(college_id, branch_id);
      res.json(rows);
    } catch (err) {
      res
        .status(500)
        .json({ error: "Failed to fetch Course Names", details: err.message });
    }
  },
  getAllCourseByClgIDBranchID: async (req, res) => {
    try {
      const { college_id, branch_id, users_id } = req.query;
      const rows = await CoursesModal.getAllCourseByClgIDBranchID(
        college_id,
        branch_id,
        users_id
      );
      res.json(rows);
    } catch (err) {
      res
        .status(500)
        .json({ error: "Failed to fetch Courses", details: err.message });
    }
  },
  CreateCourses: async (req, res) => {
    try {
      const { courseName, college_id, branch_id } = req.body;
      const rows = await CoursesModal.CreateCourses(
        courseName,
        college_id,
        branch_id
      );
      res.status(201).json({
        success: true,
        message: "Course created successfully",
        course_id: rows,
        Status: 1,
      });
    } catch (err) {
      res
        .status(500)
        .json({ error: "Failed to create Course", details: err.message });
    }
  },
};

module.exports = CoursesController;
