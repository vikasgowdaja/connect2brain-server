const express = require("express");
const ExamDetailController = require("../controllers/ExamDetailController");
const { verifyToken } = require("../utils/jwt");

const router = express.Router();

router.post("/", ExamDetailController.createExamDetails);
router.get("/getExamDetailsByExamMastID", ExamDetailController.getExamDetailsByExamMastID);

module.exports = router;
