require("dotenv").config();

const express = require("express");
const cors = require("cors");
const otpRoutes = require("./routes/otp_routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/otp", otpRoutes);

app.listen(process.env.PORT, () => {
  console.log("Server jalan di port", process.env.PORT);
});
