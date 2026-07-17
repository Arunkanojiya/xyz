
import { Otp } from "../models/Otp.js";
import { sendOtp, generateOtp } from "../helpers/otpHelper.js"

// Send OTP
const sendOtpController = async (req, res) => {
  try {
    const { phone } = req.body;

    // Generate OTP
    const otp = generateOtp();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 mins

    // Save in DB
    await Otp.create({ phone, otp, expiresAt });

    // Send via SMS
    await sendOtp(phone, otp);

    res.json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Verify OTP
const verifyOtpController = async (req, res) => {
  try {
    const { phone, otp } = req.body;

    const record = await Otp.findOne({ phone }).sort({ createdAt: -1 });

    if (!record) return res.status(400).json({ success: false, message: "No OTP found" });

    if (record.expiresAt < new Date()) {
      return res.status(400).json({ success: false, message: "OTP expired" });
    }

    if (record.otp !== otp) {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }

    // ✅ Success
    res.json({ success: true, message: "OTP verified successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export { sendOtpController, verifyOtpController}; 
