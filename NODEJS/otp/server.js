import dotenv from "dotenv";
import express from "express";
import connectDB from "./config/db.js";
import otpRoutes from "./routes/otpRoutes.js";

dotenv.config({})

const app = express();
const PORT = process.env.PORT || 5000;


// console.log("SID:", process.env.TWILIO_ACCOUNT_SID);
// console.log("TOKEN:", process.env.TWILIO_AUTH_TOKEN);
// console.log("FROM:", process.env.TWILIO_PHONE_NUMBER);


// Middleware
app.use(express.json());

// Routes
app.use("/api/otp", otpRoutes);

// DB
connectDB();
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
