import { User } from "../model/usersModel.js";;

export const createUser = async (req, res) => {
    try {
        const { name, email, phone } = req.body;
        const newUser = new User({
            name, email, phone
        });
        await newUser.save();
        return res.status(201).json({
            message: "User created successfully",
            user: newUser
        })
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export const getUsers = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 3;
        const skip = (page - 1) * limit;

        const users = await User.find().skip(skip).limit(limit);

        const total = await User.countDocuments();

        return res.status(200).json({
            page,
            limit,
            total,
            users,
            totalPages: Math.ceil(total / limit)
        })
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}