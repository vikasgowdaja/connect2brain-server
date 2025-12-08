const express = require("express");
const QuizDetailController = require("../controllers/QuizDetailController");
const { verifyToken } = require("../utils/jwt");

const router = express.Router();

router.post("/", QuizDetailController.craeteQuizDetails);
router.get("/getQuizDetails", QuizDetailController.getQuizDetails);
router.get("/", QuizDetailController.getQuizDetByID);
router.put("/", QuizDetailController.updateQuizDetails);
router.put("/updateDeleted", QuizDetailController.updateDeleted);

module.exports = router;
