import mongoose,{ Schema } from "mongoose";


const userSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
    },
    age: {
        type: Number,
        required: true
    },
    password: {
        type: String,
        required: true
    }

}, { timestamps: true })

export const Users = mongoose.model('Users', userSchema);