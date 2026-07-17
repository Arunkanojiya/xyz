import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null); // track which todo is being edited

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/get/todo");
      setTodos(response.data);
    } catch (error) {
      console.error("Failed to fetch todos:", error);
    }
  };

  // Add or Update todo
  const handleSubmit = async () => {
    if (!input.trim()) return;

    try {
      if (editId) {
        // ✅ Update existing todo
        await axios.put(`http://localhost:8000/api/update/todo/${editId}`, {
          todo: input,
        }); 
        setEditId(null);
      } else {
        // ➕ Add new todo
        await axios.post("http://localhost:8000/api/create/todo", {
          todo: input,
          completed: false,
        });
      }
      setInput("");
      fetchTodos();
    } catch (error) {
      console.log(error.response?.data?.message);
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/delete/todo/${id}`);
      fetchTodos();
    } catch (error) {
      console.log(error.response?.data?.message);
    }
  };

  // Toggle completed
  const toggleComplete = async (id, completed) => {
    try {
      await axios.put(`http://localhost:8000/api/update/todo/${id}`, {
        completed: !completed,
      });
      fetchTodos(); // Refresh the list to show updated status
    } catch (error) {
      console.log(error.response?.data?.message);
    }
  };

  //  what is this line for? to populate input field with existing todo text
  const startEdit = (todo) => {
    setInput(todo.todo);
    setEditId(todo._id);
  };

  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-500 to-green-400">
      <div className="bg-white shadow-lg rounded-2xl p-16 w-full max-w-md">
        <h2 className="text-center text-2xl font-bold text-gray-800">
          MERN Todo App
        </h2> 

        <div className="flex mt-6">
          <input
            type="text"
            className="border border-r-0 rounded-l-lg px-4 py-2 w-full"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            className="bg-blue-600 px-4 py-2 rounded-r-lg text-white"
            onClick={handleSubmit}
          >
            {editId ? "Update" : "Add"}
          </button>
        </div>

        <ul className="mt-6 space-y-2">
          {todos.map((todo) => (
            <li
              key={todo._id}
              className="flex justify-between items-center bg-gray-100 p-2 rounded"
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(todo._id, todo.completed)}
              />
              <span
                className={
                  todo.completed ? "line-through text-gray-500" : "text-gray-800"
                }
              >
                {todo.todo}
              </span>
              <div className="space-x-2">
                <button
                  className="px-2 py-1 bg-yellow-500 text-white rounded"
                  onClick={() => startEdit(todo)}
                >
                  Edit
                </button>
                <button
                  className="px-2 py-1 bg-red-500 text-white rounded"
                  onClick={() => deleteTodo(todo._id)}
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
