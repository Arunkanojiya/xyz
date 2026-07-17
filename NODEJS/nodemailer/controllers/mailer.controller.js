import { generateOtp, sendEmail } from "../helpers/mailer.js";
import { Otp } from "../model/otp.model.js";


export const sendOtpController = async (req, res) => {
    try {
        const { email } = req.body;
        const otp = await generateOtp()

        const otpEntry = new Otp({
            email,
            otp
        })

        await otpEntry.save();
        await sendEmail(email, "YOUR OTP CODE", `Your OTP is ${otp}. It will be expire in 5 minutes`);

        res.json({ success: true, message: "OTP sent to email" });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Internal Server Error"
        })

    }
}



export const verifyOtpController = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const record = await Otp.findOne({ email }).sort({ createdAt: -1 });

    if (!record) {
      return res.status(400).json({ success: false, message: "No OTP found or expired" });
    }

    if (record.otp !== otp) {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }

    await Otp.deleteMany({ email });

    return res.json({ success: true, message: "OTP verified successfully" });

  } catch (error) {
    console.error("Verify OTP Error:", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
