import express from "express";
import { addTodo, deleteTodo, getTodo, updateTodo } from "../controllers/todo.controller.js";

const router = express.Router();

router.get('/get/todo',getTodo)
router.post('/create/todo',addTodo)
router.put('/update/todo/:id',updateTodo)
router.delete('/delete/todo/:id',deleteTodo)


export default router;