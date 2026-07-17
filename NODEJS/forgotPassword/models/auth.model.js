import mongoose from "mongoose";
import bcrypt from "bcrypt";
const authSchema =  mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    resetPasswordToken: String,
    resetPasswordExpires: Date,
});

authSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next()
    this.password = await bcrypt.hash(this.password, 10);
    next();
})

authSchema.methods.comparePassword = async function(enteredpassword) {
        return await bcrypt.compare(enteredpassword,this.password);
}

export const Auth = mongoose.model("Auth", authSchema)