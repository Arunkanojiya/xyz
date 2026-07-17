import { Todo } from "../model/todo.model.js";

export const addTodo = async (req, res) => {
    try {
        const { todo, completed } = req.body;
        const todos = new Todo({ todo, completed });
        await todos.save();
        res.status(201).json({ message: "Todo added successfully", data: todos });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

export const getTodo = async (req, res) => {
    try {
        const todos = await Todo.find().sort({ createdAt: -1 });
        res.status(200).json(todos);
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

export const updateTodo = async (req, res) => {
    try {
        const id = req.params.id;
        const { todo, completed } = req.body;
        const updatedTodo = await Todo.findByIdAndUpdate(
            id,
            { $set: { todo, completed } },
            { new: true, runValidators: true }
        );
        if (!updatedTodo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }
        res.status(200).json({
            message: "Todo updated successfully",
            data: updatedTodo
        });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

export const deleteTodo = async (req, res) => {
    try {
        const id = req.params.id;
        const deletedTodo = await Todo.findByIdAndDelete(id);
        if (!deletedTodo) {
            return res.status(404).json({ message: "Todo not found" });
        }
        res.status(200).json({ message: "Todo deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};
