const express = require("express");
const BranchNameController = require("../controllers/BranchNameController");
const { verifyToken } = require("../utils/jwt");

const router = express.Router();

router.get("/getBranchByCollegeID", BranchNameController.getBranchByCollegeID);
router.post("/", BranchNameController.createBranchName);

module.exports = router;
