import { Router } from "express";
import { User } from "../models/users.model.js";
const router = Router();

router.post("/create", async (req, res) => {
    try {
        const { name, email, age } = req.body;

        const newUser = new User({ name, email, age })

        await newUser.save()
        res.status(201).json({
            message: "User created successfully",
            data: newUser
        });
    } catch (error) {
        res.status(500).json({ message: "Failed to create user", error: error.message });
    }
})

router.get("/get", async (req, res) => {
    try {
        const users = await User.find()
        res.status(200).json({
            message: "User Fetched successfully",
            data: users
        });
    } catch (error) {
        res.status(500).json({ message: "Failed to fetched user", error: error.message });
    }
})

router.get("/getUser/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const users = await User.findById({ _id: id })
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetched user", error: error.message });
    }
})

router.put("/update/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, age } = req.body;
        const newData = {
            name,
            email,
            age
        }
        const updatedData = await User.findByIdAndUpdate({ _id: id }, newData, { new: true })
        res.status(200).json({
            message: "User Updated successfully",
            data: updatedData
        });
    } catch (error) {
        res.status(500).json({ message: "Failed to update user", error: error.message });
    }
})

router.delete("/delete/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await User.findByIdAndDelete({ _id: id })
        res.status(200).json({message:"Delete successfully"});
    } catch (error) {
        res.status(500).json({ message: "Failed to fetched user", error: error.message });
    }
})
export default router;