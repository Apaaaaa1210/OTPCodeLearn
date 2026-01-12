const otpService = require("../services/otp_service");
const mailService = require("../services/mail_service");

exports.requestOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email wajib diisi" });
    }

    const otp = await otpService.createOTP(email);
    await mailService.sendOTP(email, otp);

    res.json({ message: "OTP terkirim" });
  } catch (err) {
    console.error("REQUEST OTP ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const valid = await otpService.verifyOTP(email, otp);

    if (!valid) {
      return res.status(400).json({ message: "OTP salah" });
    }

    res.json({ message: "OTP valid" });
  } catch (err) {
    console.error("VERIFY OTP ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};
