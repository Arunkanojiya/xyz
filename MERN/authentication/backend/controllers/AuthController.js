import { User } from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken"
import dotenv from 'dotenv'

dotenv.config();

const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "Email already exists, You can login", success: false });
        }

        const newUser = new User({ name, email, password }); // Renamed instance to newUser
        newUser.password = await bcrypt.hash(password, 10);
        await newUser.save();

        res.status(201).json({
            message: "Signup successfully",
            success: true
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        const errorMsg = "Invalid email or password";
        if (!user) {
            return res.status(403).json({ message: errorMsg, success: false });
        }

        const isPasswordEqual = await bcrypt.compare(password, user.password);

        if (!isPasswordEqual) {
            return res.status(403).json({ message: errorMsg, success: false });
        }

        
        console.log("JWT Secret: ", process.env.JWT_SECRET);

        const jwtToken = jwt.sign(
            { email: user.email, _id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        )



        res.status(200).json({
            message: "Login successfully",
            success: true,
            jwtToken,
            email,
            name:user.name,
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};

export { signup, login };
