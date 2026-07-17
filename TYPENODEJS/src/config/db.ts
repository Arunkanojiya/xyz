import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();


export const connectDB = async() :Promise<void> => {
    try {
        const mongoURL = process.env.MONGO_URL
        if (!mongoURL) {
            throw new Error("MONGO_URL is not defined in environment variables");
        }
        await mongoose.connect(mongoURL);
        console.log("Connected to MongoDB");

    } catch (error) {
        console.error("Error connecting to MongoDB:", error);   
        process.exit(1);
    }
}