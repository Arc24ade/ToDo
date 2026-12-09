import { Router } from "express";
import { completeTodo, createTodo, delTodo, updateTodo } from "../controllers/todos.controller.js";

const router = Router()

router.post('/createTodo',createTodo)
router.patch('/updateTodo/:id',updateTodo)
router.delete('/delTodo/:id',delTodo)
router.patch('/completeTodo/:id',completeTodo)

export default router;