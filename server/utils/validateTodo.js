export function validateTodo(text) {
  if (!text || typeof text !== "string" || !text.trim()) {
    return "Todo text is required";
  }
  if (text.length > 200) {
    return "Todo too long";
  }
  return null;
}