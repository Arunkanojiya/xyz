import axios from 'axios';
import React, { useEffect, useState } from 'react'

const App1 = () => {
    const [input, setInput] = useState("");
    const [todos, setTodos] = useState([]);
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchTodos()
    }, [])

    const fetchTodos = async () => {
        try {
            const response = await axios.get(`http://localhost:8000/api/get/todo`)
            setTodos(response.data)
            // console.log(response);

        } catch (error) {
            console.log("Failed to fetch todos", error);
        }
    }

    const handleSubmit = async () => {
        if (!input.trim()) return;
        try {
            if (editId) {
                await axios.put(`http://localhost:8000/api/update/todo/${editId}`, {
                    todo: input
                });
                setEditId(null) // what is this line for? to reset editId after updating
            } else {
                await axios.post(`http://localhost:8000/api/create/todo`, {
                    todo: input,
                    complete: false
                })
            }
            setInput("");
            fetchTodos()
        } catch (error) {
            console.log(error.response?.data?.message);
        }
    }

    const deleteTodo = async (id) => {
        try {
            await axios.delete(`http://localhost:8000/api/delete/todo/${id}`)
            fetchTodos()
        } catch (error) {
            console.log(error.response?.data?.message);
        }
    }

    // Toggle complete status of todo item  waht is this line for? to update the completed status
    const toggleComplete = async (id, completed) => {
        try {
            await axios.put(`http://localhost:8000/api/update/todo/${id}`, {
                completed: !completed
            })
            fetchTodos()
        } catch (error) {
            console.log(error.response?.data?.message);
        }
    }


    const startEdit = (todo) => {
        setInput(todo.todo)
        setEditId(todo._id)
    }


    return (
        <div className='w-full min-h-screen flex justify-center items-center bg-gradient-to-r from-green-500 to-blue-600'>
            <div className='bg-white shadow-lg rounded-2xl p-16 w-full max-w-md'>
                <h2 className='text-center font-bold text-2xl text-gray-800'>MERN STACK Todo Application</h2>
                <div className='flex mt-6'>
                    <input type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className='border border-r-0 px-4 py-2 rounded-l-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition'
                    />
                    <button className=' rounded-r-lg px-6 py-2 bg-blue-500 hover:bg-blue-600 transition-all duration-200 text-white'
                        onClick={handleSubmit}
                    >{
                        editId ? "UPDATE" : "ADD"
                    }</button>
                </div>


                <ul className='mt-5 space-y-2'>
                    {
                        todos.map((todo) => (
                            <li
                                key={todo._id}
                                className='bg-gray-100 flex justify-between px-4 py-2 rounded-2xl w-full'>
                                <input type="checkbox" 
                                checked={todo.completed}
                                onChange={() => toggleComplete(todo._id, todo.completed)} />
                                <span className={
                                    todo.completed ? "line-through" : "text-gray-800"
                                }

                                >{todo.todo}</span>
                                <div className='space-x-2'>
                                    <button className='bg-yellow-500 hover:bg-yellow-600  px-2 py-1 text-gray-100 rounded'
                                    onClick={()=> startEdit(todo)}
                                    >EDIT</button>
                                    <button className='px-2 py-1 text-white rounded bg-red-500 hover:bg-red-600'
                                        onClick={() => deleteTodo(todo._id)}
                                    >DELETE</button>
                                </div>
                            </li>
                        ))
                    }

                </ul>
            </div>

        </div>
    )
}

export default App1