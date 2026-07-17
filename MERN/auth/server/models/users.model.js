import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt"

const userModel = new Schema({
    firstname: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true
    }
})

userModel.pre('save', async function (next) {
    if(!this.isModified('password')) return next();
    try {
        const hashed = await bcrypt.hash(this.password,10);
        this.password = hashed;
        next();
    } catch (error) {
        next(error)
    }
})

userModel.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
}

export const Users = mongoose.model('Users', userModel) 