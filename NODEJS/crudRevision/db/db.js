import mongoose from "mongoose";

const connectDb = async()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGOURL);
    } catch (error) {
        console.log(error);
        
    }
}

export default connectDb;