import mongoose from "mongoose";
import { Schema } from "mongoose";


const imageSchema = new Schema({
    image:{
        type:String,
        required:true
    }
})

export const Image = mongoose.model('Image', imageSchema);