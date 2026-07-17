import { Todo } from "../models/Todo.js";
import { User } from "../models/User.js";
import jwt from "jsonwebtoken";
const resolvers = {
    Query: {
        getTodos: async (_,__,{user}) => {
            if(!user) throw new Error("Unauthorized");
            return await Todo.find({ user: user.userId }).populate('user');
    }
},
    Mutation: {

        register: async (_, { name, email, password }) => {
            const exists = await User.findOne({ email })
            if (exists) {
                throw new Error("User already exists")
            }
            const newUser = new User({ name, email, password });
            await newUser.save();
            const token = jwt.sign({ userId: newUser.id }, process.env.JWT_SECRET, { expiresIn: '1d' })
            return {
                token,
                user: newUser
            }
        },

        login: async (_, { email, password }) => {
            const user = await User.findOne({ email })
            if (!user) {
                throw new Error("User not found")
            }
            const isMatch = await user.comparePassword(password);
            if (!isMatch) {
                throw new Error("Invalid credentials")
            }
            const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' })

            return {
                token,
                user
            }

        },


        createTodo: async (_, { title, completed },{user}) => {
            const newTodo = new Todo({ title, completed,user: user.userId });
            return await newTodo.save();
        },

        updateTodo: async (_, { id, title, completed }) => {
            const updates = {};
            if (title !== undefined) updates.title = title;
            if (completed !== undefined) updates.completed = completed;

            const updatedTodo = await Todo.findByIdAndUpdate(
                id,
                { $set: updates },
                { new: true }
            );

            if (!updatedTodo) {
                throw new Error("Todo not found");
            }

            return updatedTodo;
        },
        deleteTodo: async (_, { id }) => {
            const deletedTodo = await Todo.findByIdAndDelete(id);
            if (!deletedTodo) {
                throw new Error("Todo not found");
            }
            return "Todo deleted successfully";
        }

    }
}
export default resolvers;