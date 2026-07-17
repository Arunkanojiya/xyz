import { Auth } from "../models/auth.model.js";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import bcrypt from "bcrypt";

// Register
export const registerController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const isExisted = await Auth.findOne({ email });
    if (isExisted) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    const user = new Auth({ email, password });
    await user.save();

    res.status(200).json({ success: true, message: "User Registered Successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Login
export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Auth.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, message: "Invalid Credential" });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid Credential" });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.SECRET_KEY,
      { expiresIn: "2h" }
    );

    res.status(200).json({ success: true, message: "Login Successfully", token });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// Forgot Password
export const forgotPasswordController = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await Auth.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, message: "User not found ❌" });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    user.resetPasswordToken = resetToken; // in prod → hash before saving   
    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000; //
    await user.save();


    //    // Create reset link (frontend URL)
    // const resetUrl = `http://localhost:3000/reset-password/${resetToken}`;

    // // Send email
    // await sendEmail(
    //   user.email,
    //   "Password Reset Request",
    //   `<p>You requested a password reset.</p>
    //    <p>Click here to reset your password: <a href="${resetUrl}">${resetUrl}</a></p>
    //    <p>This link will expire in 15 minutes.</p>`
    // );

    res.json({
      success: true,
      message: "Password reset token generated",
      resetToken,
      expiresIn: "15 minutes"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};




// Reset Password
export const resetPasswordController = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    const user = await Auth.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({ success: false, message: "Invalid or expired token ❌" });
    }

    user.password = password;

    //After the password is reset, the token should not be usable again.
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ success: true, message: "Password reset successful ✅" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
