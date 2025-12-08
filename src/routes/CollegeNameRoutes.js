const express = require("express");
const CollegeNameController = require("../controllers/CollegeNameController");
const { verifyToken } = require("../utils/jwt");

const router = express.Router();

router.get("/", CollegeNameController.getAllCollegeNames);
router.post("/", CollegeNameController.createCollegeName);

module.exports = router;
