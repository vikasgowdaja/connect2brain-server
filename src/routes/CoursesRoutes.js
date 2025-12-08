const express = require("express");
const CoursesController = require("../controllers/CoursesController");
const { verifyToken } = require("../utils/jwt");

const router = express.Router();

router.get("/", CoursesController.getAllCoursesNames);
router.get(
  "/getAllCourseByClgIDBranchID",
  CoursesController.getAllCourseByClgIDBranchID
);
router.post("/", CoursesController.CreateCourses);

module.exports = router;
