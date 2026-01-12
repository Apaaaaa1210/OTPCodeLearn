const express = require("express");
const router = express.Router();
const otpController = require("../controllers/otp_controllers");

router.post("/request-otp", otpController.requestOTP);
router.post("/verify-otp", otpController.verifyOTP);

module.exports = router;
