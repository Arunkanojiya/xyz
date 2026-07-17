import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
  otp: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 300, // Auto-delete after 300 seconds (5 minutes)
  },
});

export const Otp = mongoose.model("Otp", otpSchema);


// for manually
//   expiresIn:{
//         type:Date,
//         required:true
//     }