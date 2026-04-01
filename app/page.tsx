"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState<any[]>([]);
  const [title, setTitle] = useState("");


  const fetchTodos = async () => {
    const res = await fetch("/api/todos");
    const data = await res.json();
    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    await fetch("/api/todos", {
      method: "POST",
      body: JSON.stringify({ title }),
    });
    setTitle("");
    fetchTodos();
  };

  const deleteTodo = async (id: number) => {
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    fetchTodos();
  };

return (
  <div className="h-screen flex items-center justify-center bg-gray-100">
   
    <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md text-center">
      <h1 className="text-2xl font-bold mb-4 text-black">Todo App</h1>

      <div className="flex text-black gap-2 mb-4">
        
        <input
          className="border p-2 flex-1 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task..."
        />
        <button
          onClick={addTodo}
          className="bg-blue-500 text-black px-4 rounded"
        >
          Add
        </button>
      </div>
      <h4 className="text-black">Your Task</h4>
      <ul className="space-y-2">
          {todos.length === 0 && (
            <p className="text-gray-500">No tasks yet</p>
          )}
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex text-black justify-between items-center bg-gray-100 p-2 rounded"
          >
            <span>{todo.title}</span>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="bg-blue-500 text-black px-4 rounded"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  </div>
);
}