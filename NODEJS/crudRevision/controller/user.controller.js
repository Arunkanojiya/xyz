import { Users } from "../models/users.js";
import dotenv from "dotenv"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";
dotenv.config({})
const createUser = async (req, res) => {
    const { name, email, age, password } = req.body;

    const existingUser = await Users.findOne({ email })
    if (existingUser) {
        return res.status(400).json({ message: "User already exists" })
    }

    const Encreapted = await bcrypt.hash(password, 10)

    const user = new Users({
        name,
        email,
        age,
        password: Encreapted
    })
    await user.save()
    res.json({
        success: "true",
        message: "User created successfully",
        data: user
    })
}

const getUser = async (req, res) => {
    const users = await Users.find();
    res.status(200).json({
        success: true,
        message: "Users retrieved successfully",
        data: users
    })
}

const deleteUser = async (req, res) => {
    const id = req.params.id;
    // const { email } = req.body
    // const findUser = await Users.findOne({ email });
    // if (!findUser) {
    //     return res.status(404).json({ message: "User doesnot exist" })
    // }
    const user = await Users.findByIdAndDelete(id)
    res.json({
        success: true,
        message: "User deleted successfully",
        data: user
    })
}

const updateUser = async (req, res) => {
    const id = req.params.id;
    const { name, email, age, password } = req.body;
    const existedUser = await Users.findById(id);
    if (!existedUser) {
        return res.status(404).json({ message: "User doesnot exist" })
    }

    const updatedData = {};
    if(name) updatedData.name = name;
    if(email) updatedData.email = email;
    if(typeof age != 'undefined') updatedData.age = age;
    if(password){
        updatedData.password = await bcrypt.hash(password,10);
    }

    const updateUser = await Users.findByIdAndUpdate(id, { $set: updatedData }, { new: true }).select('-password');

    res.json({
        success: true,
        message: "User updated successfully",
        data: updateUser
    })
}

const loginUser = async (req, res) => {
    const { email, password } = req.body
    const user = await Users.findOne({ email })
    if (!user) {
        return res.status(404).json({ message: "User doesnot exist" })
    }
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
        return res.status(404).json({ message: "Invalid password" })
    }

    const token = jwt.sign({ _id: user._id, email: user.email }, process.env.SECRET_KEY, { expiresIn: '2h' })
    res.json({
        success: true,
        message: "User logged in successfully",
        token
    })

}

export {
    createUser,
    getUser,
    deleteUser,
    updateUser,
    loginUser
}