import twilio from "twilio";
import otpGenerator from "otp-generator";
import dotenv from "dotenv";
dotenv.config();


const client = twilio(
  String(process.env.TWILIO_ACCOUNT_SID || "").trim(),
  String(process.env.TWILIO_AUTH_TOKEN || "").trim()
);

const sendOtp = async (phone, otp) => {
  try {
    const msg = await client.messages.create({
      body: `Your OTP is ${otp}. It is valid for 5 minutes.`,
      from: String(process.env.TWILIO_PHONE_NUMBER).trim(),
      to: phone,
    });
    // console.log(`📩 OTP sent! SID: ${msg.sid}`);
  } catch (error) {
    console.error("❌ Error sending OTP:", error);
    throw error;
  }
};

const generateOtp = () => {
  return otpGenerator.generate(6, {
    digits: true,
    upperCaseAlphabets: false,
    specialChars: false,
    lowerCaseAlphabets: false,
  });
};

export { sendOtp, generateOtp };
