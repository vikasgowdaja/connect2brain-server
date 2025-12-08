// routes/emailVerificationRoutes.js
const express = require("express");
const EmailVerificationControllers = require("../controllers/EmailVerificationControllers");

const router = express.Router();

router.post("/send-verification-code", EmailVerificationControllers.sendVerificationCode);
router.post("/resend-verification-code", EmailVerificationControllers.resendVerificationCode);

module.exports = router;