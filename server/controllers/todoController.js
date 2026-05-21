import * as service from "../services/todoService.js";
import { validateTodo } from "../utils/validateTodo.js";

export const getTodos = (req, res) => {
  res.json(service.fetchTodos());
};

export const addTodo = (req, res) => {
  const { text } = req.body;

  const error = validateTodo(text);
  if (error) return res.status(400).json({ error });

  const todo = service.createTodo(text);
  res.status(201).json(todo);
};

export const updateTodo = (req, res) => {
  const { id } = req.params;
  const { text, completed } = req.body;

  if (text !== undefined) {
    const error = validateTodo(text);
    if (error) return res.status(400).json({ error });
  }

  const updated = service.updateTodo(id, {
    ...(text !== undefined && { text }),
    ...(completed !== undefined && { completed }),
  });

  if (!updated) {
    return res.status(404).json({ error: "Todo not found" });
  }

  res.json(updated);
};

export const removeTodo = (req, res) => {
  const { id } = req.params;

  const success = service.deleteTodo(id);
  if (!success) {
    return res.status(404).json({ error: "Todo not found" });
  }

  res.status(204).send();
};