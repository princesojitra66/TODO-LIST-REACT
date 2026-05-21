const API_BASE = '/api/todos';

export const fetchService = {
  getTodos: async () => {
    const response = await fetch(API_BASE);
    if (!response.ok) throw new Error('Fetch failed');
    return response.json();
  },

  toggleTodo: async (id, completed) => {
    const response = await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed }),
    });
    if (!response.ok) throw new Error('Toggle failed');
    return response.json();
  },

  addTodo: async (text) => {
    const response = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    if (!response.ok) throw new Error('Add failed');
    return response.json();
  },

  deleteTodo: async (id) => {
    const response = await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Delete failed');
  }
};
