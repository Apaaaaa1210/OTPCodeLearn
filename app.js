const express = require("express");
const otpRoutes = require("./routes/otp_routes");

const app = express();
app.use(express.json());
app.use("/api", otpRoutes);

module.exports = app;
