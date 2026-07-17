import mongoose from 'mongoose';
import dotenv from "dotenv"

dotenv.config();

const connectionDB = async () => {
    try {
     const connection = await mongoose.connect(process.env.MONGODB_URL)
     console.log("MongoDB connected successfully");
     
    } catch (error) {
        console.log("Connection is failed",error);
        process.exit(1)
        
    }
}

export { connectionDB }