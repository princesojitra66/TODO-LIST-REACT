import { getTodos, setTodos } from "../data/store.js";

export function fetchTodos() {
  return getTodos();
}

export function createTodo(text) {
  const todos = getTodos();

  const newTodo = {
    id: crypto.randomUUID(),
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };

  setTodos([newTodo, ...todos]);
  return newTodo;
}

export function updateTodo(id, updates) {
  let todos = getTodos();

  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return null;

  todos[index] = { ...todos[index], ...updates };
  setTodos(todos);

  return todos[index];
}

export function deleteTodo(id) {
  const todos = getTodos();
  const exists = todos.some((t) => t.id === id);

  if (!exists) return false;

  setTodos(todos.filter((t) => t.id !== id));
  return true;
}