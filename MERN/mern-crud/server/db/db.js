import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connectDB = async () => {
    try {
        const connectionString = await mongoose.connect(process.env.MONGO_URL)
            console.log("MongoDb is Connected")
            
    } catch (error) {
        console.log("MongoDB connection is failed",error);
        process.exit(1);
    }
}

export default connectDB;