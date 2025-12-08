// routes/usersInfoRoutes.js (Updated)
const express = require("express");
const UsersInfoControllers = require("../controllers/UsersInfoControllers");

const router = express.Router();

router.post("/", UsersInfoControllers.createUsersInfo);
router.get("/getpassword", UsersInfoControllers.getDataByuserName);
router.get("/getUsersByID", UsersInfoControllers.getUsersByID);
router.get("/getFilteredUsers", UsersInfoControllers.getFilteredUsers);
router.get("/checkEmail/:email", UsersInfoControllers.checkEmailExists);
router.get(
  "/checkUsername/:username",
  UsersInfoControllers.checkUsernameExists
);

module.exports = router;
