import { Users } from "../models/users.model.js";
import CustomError from "../lib/customError.js";
import jwt from "jsonwebtoken";

export const handleSignup = async (req, res, next) => {
    try {
        const { firstname, lastname, email, password } = req.body;
        if (!firstname || !lastname || !email || !password) {
            return next(new CustomError('Please fill in all fields', 400));
        }
        const existingUser = await Users.findOne({ email });
        if (existingUser) {
            return next(new CustomError('Email already exist', 400));
        }
        const user = new Users({ firstname, lastname, email, password });
        await user.save();
        const cleanUser = await Users.findById(user._id).select('-password');
        res.status(201).json({ message: 'User Signup successfully', data: cleanUser });

    } catch (error) {
        next(error)
    }
}

export const handleLogin = async (req, res, next) => {
    try {

        const { email, password } = req.body;
        if (!email || !password) {
            return next(new CustomError('Please fill in all fields', 400));
        }
        const user = await Users.findOne({ email });
        if (!user) {
            return next(new CustomError('Invalid email or password', 401));
        }

        const isValidPassword = await user.comparePassword(password);
        if (!isValidPassword) {
            return next(new CustomError('Invalid email or password', 401));
        }


        const token = jwt.sign({ userId: user._id }, process.env.SECRET_KEY, { expiresIn: '1h' })

        const clearUser = await Users.findById(user._id).select('-password');

        res.status(200).json({ message: 'User logged in successfully', data:clearUser,
            token
         })
    } catch (error) {
        next(error)
    }
}