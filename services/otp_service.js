const bcrypt = require("bcrypt");
const db = require("../config/db");

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

exports.createOTP = async (email) => {
  const otp = generateOtp();
  const otpHash = await bcrypt.hash(otp, 10);

  const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 menit

  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO otp_codes (email, otp_hash, expires_at)
      VALUES (?, ?, ?)
    `;

    db.query(sql, [email, otpHash, expiresAt], (err) => {
      if (err) return reject(err);

      console.log("OTP SAVED TO DB");
      resolve(otp);
    });
  });
};

exports.verifyOTP = async (email, otpInput) => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT * FROM otp_codes
      WHERE email = ? AND is_used = false
      ORDER BY created_at DESC
      LIMIT 1
    `;

    db.query(sql, [email], async (err, results) => {
      if (err) return reject(err);
      if (results.length === 0) return resolve(false);

      const otpData = results[0];

      if (new Date() > otpData.expires_at) {
        return resolve(false);
      }

      const match = await bcrypt.compare(otpInput, otpData.otp_hash);
      if (!match) return resolve(false);

      db.query("UPDATE otp_codes SET is_used = true WHERE id = ?", [
        otpData.id,
      ]);

      resolve(true);
    });
  });
};
