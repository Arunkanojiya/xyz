import mongoose from "mongoose";

export const mongoConnect = async() => {
    try {
         await mongoose.connect(process.env.MONGO_URL)
         console.log('Connected to MongoDB')
    } catch (error) {
        console.log(`Mongodb connection Error`,error);
        process.exit(1);
        
    }
}