import express from "express";
import {
  getTodos,
  addTodo,
  updateTodo,
  removeTodo,
} from "../controllers/todoController.js";

const router = express.Router();

router.get("/", getTodos);
router.post("/", addTodo);
router.put("/:id", updateTodo);
router.delete("/:id", removeTodo);

export default router;