const express = require("express");
const router = express.Router();
const sendEmail = require("./emailSender");

let otpStore = {};  

// SEND OTP
exports.SendOTP = async (req, res) => {
  try {
    const { email } = req.query;
    console.log("Email received for OTP:", email);
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore[email] = otp;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const htmlTemplate = `
      <h2>Your OTP Code</h2>
      <p>Your OTP is: <strong>${otp}</strong></p>
      <p>This OTP will expire in 5 minutes.</p>
    `;

    const response = await sendEmail(email, "Your OTP Code", htmlTemplate);

    if (response.success) {
      return res.json({ message: "OTP sent to email" });
    } else {
      return res.status(500).json({ error: response.error });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// VERIFY OTP
exports.VerifyOTP = async (req, res) => {
  try {
    const { email, OTP } = req.body;
    console.log("Verifying OTP for email:", email, "with OTP:", OTP);
    if (!email || !OTP) {
      return res.status(400).json({ success: false, message: "Phone and OTP are required" });
    }

    if (otpStore[email] && otpStore[email] == OTP) {
      delete otpStore[email];
      return res.json({ success: true, message: "OTP Verified" });
    }
    res.json({ success: false, message: "Invalid OTP" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
