import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const uri = process.env.MONGOURL?.trim();
    if (!uri) throw new Error("MongoDB URI is missing!");

    await mongoose.connect(uri);
    console.log("MongoDB connected ✅");
  } catch (error) {
    console.error("MongoDB connection failed ❌", error);
  }
};

export default connectDB;
