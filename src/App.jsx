import React, { useReducer, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Loader2,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import { fetchService } from './services/fetchService.js';

const initialState = {
  todos: [],
  loading: true,
  error: null,
};

function todoReducer(state, action) {
  switch (action.type) {
    case 'SET_TODOS':
      return { ...state, todos: action.payload, loading: false, error: null };
    case 'ADD_TODO':
      return { ...state, todos: [action.payload, ...state.todos] };
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [newTodo, setNewTodo] = useState('');

  const fetchTodos = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const data = await fetchService.getTodos();
      dispatch({ type: 'SET_TODOS', payload: data });
    } catch {
      dispatch({
        type: 'SET_ERROR',
        payload: 'Failed to sync with server.',
      });
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      const added = await fetchService.addTodo(newTodo);
      dispatch({ type: 'ADD_TODO', payload: added });
      setNewTodo('');
    } catch {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to add todo.' });
    }
  };

  const handleToggle = async (id, currentStatus) => {
    try {
      dispatch({ type: 'TOGGLE_TODO', payload: id });
      await fetchService.toggleTodo(id, !currentStatus);
    } catch {
      dispatch({ type: 'TOGGLE_TODO', payload: id });
      dispatch({
        type: 'SET_ERROR',
        payload: 'Failed to update status.',
      });
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetchService.deleteTodo(id);
      dispatch({ type: 'DELETE_TODO', payload: id });
    } catch {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to delete.' });
    }
  };

  const remaining = state.todos.filter((t) => !t.completed).length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-[#0F0F10] to-[#1A1A1D] text-[#F5F5F7] p-6 md:p-12 font-sans"
    >
      <div className="max-w-2xl mx-auto">
        {/* HEADER */}
        <header className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="text-5xl font-semibold tracking-tight mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              My Tasks
            </h1>
            <p className="text-gray-400 text-lg">
              {remaining} tasks remaining
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={fetchTodos}
            className="flex items-center gap-2 bg-white/5 backdrop-blur-xl px-4 py-2 rounded-full border border-white/10 cursor-pointer"
          >
            <RefreshCw
              className={`w-4 h-4 text-blue-400 ${
                state.loading ? 'animate-spin' : ''
              }`}
            />
            <span className="text-sm font-medium text-gray-200">Sync</span>
          </motion.div>
        </header>

        {/* ERROR */}
        {state.error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400">
            <AlertCircle className="w-5 h-5" />
            <span className="text-sm font-medium">{state.error}</span>
          </div>
        )}

        {/* INPUT */}
        <form onSubmit={handleAddTodo} className="mb-8 relative">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a new task..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 pr-16 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all placeholder-gray-500"
          />
          <button
            type="submit"
            disabled={!newTodo.trim()}
            className="absolute right-2 top-2 bottom-2 aspect-square bg-blue-600 text-white rounded-xl flex items-center justify-center disabled:opacity-40 hover:bg-blue-500 transition-all active:scale-90"
          >
            <Plus className="w-6 h-6" />
          </button>
        </form>

        {/* LIST */}
        <section className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden">
          {state.loading && state.todos.length === 0 ? (
            <div className="p-12 flex flex-col items-center text-gray-400">
              <Loader2 className="w-10 h-10 animate-spin text-blue-400 mb-4" />
              <p>Syncing...</p>
            </div>
          ) : (
            <ul className="divide-y divide-white/10">
              <AnimatePresence initial={false}>
                {state.todos.map((todo) => (
                  <motion.li
                    key={todo.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="p-5 flex items-center group hover:bg-white/5 transition-all"
                  >
                    <button
                      onClick={() =>
                        handleToggle(todo.id, todo.completed)
                      }
                      className="mr-4 text-gray-500 hover:text-blue-400"
                    >
                      {todo.completed ? (
                        <CheckCircle2 className="w-6 h-6 text-blue-400" />
                      ) : (
                        <Circle className="w-6 h-6" />
                      )}
                    </button>

                    <span
                      className={`text-lg flex-1 transition-all ${
                        todo.completed
                          ? 'text-gray-500 line-through opacity-70'
                          : 'text-white'
                      }`}
                    >
                      {todo.text}
                    </span>

                    <button
                      onClick={() => handleDelete(todo.id)}
                      className="opacity-0 group-hover:opacity-100 p-2 text-gray-500 hover:text-red-400 transition-all rounded-lg hover:bg-red-500/10 hover:scale-110"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>

              {state.todos.length === 0 && !state.loading && (
                <div className="p-12 text-center text-gray-500">
                  <p className="text-xl font-medium mb-2">
                    You're all clear ✨
                  </p>
                  <p className="text-sm">Add a task to get started.</p>
                </div>
              )}
            </ul>
          )}
        </section>

        {/* FOOTER */}
        <footer className="mt-8 text-center text-gray-500 text-sm italic">
          Built with React • useReducer • Express • Fetch API
        </footer>
      </div>
    </motion.div>
  );
}