// src/Dashboard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const user = JSON.parse(localStorage.getItem("user")); // 👈 Get user data
    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate('/login')
    }

    return (
        <div className='w-full min-h-screen flex items-center justify-center bg-gray-100'>
            <div className='bg-white p-8 rounded-xl shadow-md text-center'>
                <button
                    onClick={handleLogout}
                    className='absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded'
                >
                    Logout
                </button>
                <h1 className='text-2xl font-bold text-gray-800 mb-4'>Welcome to the Dashboard!</h1>
                {user && (
                    <p className='text-gray-600 text-lg'>
                        Hello, {user.firstname.charAt(0).toUpperCase() + user.firstname.slice(1) }  ({user.email})
                    </p>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
