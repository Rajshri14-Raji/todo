"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [todos, setTodos] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  // ✅ FETCH FROM DB
  const fetchTodos = async () => {
    const res = await fetch("/api/todos");
    const data = await res.json();
    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // ✅ ADD TO DB
  const addTodo = async () => {
    if (!title.trim()) return;

    await fetch("/api/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    });

    setTitle("");
    fetchTodos();
  };

  // ✅ DELETE FROM DB
  const deleteTodo = async (id: number) => {
    await fetch(`/api/todos/${id}`, {
      method: "DELETE",
    });
    fetchTodos();
  };

  // ✅ UPDATE IN DB
  const updateTodo = async (id: number) => {
    await fetch(`/api/todos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: editText }),
    });

    setEditingId(null);
    setEditText("");
    fetchTodos();
  };

  // ✅ DELETE ALL (loop delete)
  const deleteAllTodos = async () => {
    await Promise.all(
      todos.map((todo) =>
        fetch(`/api/todos/${todo.id}`, { method: "DELETE" })
      )
    );

    fetchTodos();
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md text-center">
        <h1 className="text-2xl font-bold mb-4 text-black">Todo-List</h1>

        <div className="flex text-black gap-2 mb-4">
          <input
            className="border p-2 flex-1 rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task..."
          />
          <button
            onClick={addTodo}
            className="bg-blue-500 text-white px-4 rounded"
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
              {editingId === todo.id ? (
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="border p-1 flex-1 mr-2"
                />
              ) : (
                <span>{todo.title}</span>
              )}

              <div className="flex gap-2">
                {editingId === todo.id ? (
                  <button
                    onClick={() => updateTodo(todo.id)}
                    className="bg-green-500 text-white px-2 rounded"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setEditingId(todo.id);
                      setEditText(todo.title);
                    }}
                    className="bg-yellow-500 text-white px-2 rounded"
                  >
                    Edit
                  </button>
                )}

                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="bg-red-500 text-white px-2 rounded"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        <button
          onClick={deleteAllTodos}
          className="bg-red-500 text-white px-3 py-1 rounded mt-3"
        >
          Delete All
        </button>
      </div>
    </div>
  );
}
