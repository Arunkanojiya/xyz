import dotenv from "dotenv";
import twilio from "twilio";

dotenv.config();

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

async function testSms() {
  try {
    const msg = await client.messages.create({
      body: "Hello! This is a test SMS 🚀",
      from: process.env.TWILIO_PHONE_NUMBER,
      to: "+919737206729", // <-- your test number
    });
    console.log("✅ Message sent:", msg.sid);
  } catch (err) {
    console.error("❌ Twilio error:", err);
  }
}

testSms();
