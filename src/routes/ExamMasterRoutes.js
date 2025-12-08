const express = require("express");
const ExamMasterController = require("../controllers/ExamMasterController");
const { verifyToken } = require("../utils/jwt");

const router = express.Router();

router.post("/", ExamMasterController.createExamMaster);
router.get("/getExamDetails", ExamMasterController.getExamDetails);
router.get(
  "/getStudentExamResults",
  ExamMasterController.getStudentExamResults
);
router.get(
  "/getDistinctCourseNameofExam",
  ExamMasterController.getDistinctCourseNameofExam
);

module.exports = router;
