import mongoose from "mongoose";

export const dbConnect = async() => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Mongodb Connect Successfully");
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
}