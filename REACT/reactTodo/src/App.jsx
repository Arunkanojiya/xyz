import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const addTodos = () => {
    if (input.trim()) {
      const newTodo = {
        id: Date.now(),
        text: input,
        completed: false
      };
      // setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setTodos([...todos, newTodo]);
      setInput("");
    }
  };

  const updateTodo = (id) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, text: editText } : todo
    ));
    setEditId(null);
    setEditText("");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-600 to-emerald-400 px-4">
      <div className="bg-white shadow-xl rounded-3xl p-6 sm:p-10 md:p-12 w-full max-w-md">
        <h2 className="text-center text-3xl font-extrabold text-gray-800 mb-6 tracking-tight">
          React Todo List
        </h2>

        <div className="flex mt-4">
          <input
            type="text"
            placeholder="Enter Todo"
            className="border border-gray-300 border-r-0 rounded-l-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            className="bg-blue-500 text-white px-6 py-2 rounded-r-lg hover:bg-blue-600 transition-all duration-300"
            onClick={addTodos}
          >
            Add
          </button>
        </div>

        <ul className="space-y-2 mt-6">
          {todos.map((todo) => (
            <li key={todo.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-100 border border-gray-200">
              <div className="flex items-center w-full">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() =>
                    setTodos(
                      todos.map((t) =>
                        t.id === todo.id ? { ...t, completed: !t.completed } : t
                      )
                    )
                  }
                  className="mr-2 h-5"
                />

                {editId === todo.id ? (
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="border px-2 py-1 rounded w-full"
                  />
                ) : (
                  <span className={`w-full ${todo.completed ? "line-through text-gray-500" : "text-gray-800"}`}>
                    {todo.text}
                  </span>
                )}
              </div>

              <div className="flex ml-2">
                {editId === todo.id ? (
                  <button
                    onClick={() => updateTodo(todo.id)}
                    className="bg-green-500 text-white px-2 py-1 rounded mr-1 hover:bg-green-600"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setEditId(todo.id);
                      setEditText(todo.text);
                    }}
                    className="bg-yellow-500 text-white px-2 py-1 rounded mr-1 hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => setTodos(todos.filter((t) => t.id !== todo.id))}
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
