const express = require("express");
const QuizMasterController = require("../controllers/QuizMasterController");
const { verifyToken } = require("../utils/jwt");

const router = express.Router();

router.post("/", QuizMasterController.craeteQuizMaster);
router.get("/getQuizMastID", QuizMasterController.getQuizMastID);
router.put("/updateRadyForQuiz", QuizMasterController.updateRadyForQuiz);

module.exports = router;
