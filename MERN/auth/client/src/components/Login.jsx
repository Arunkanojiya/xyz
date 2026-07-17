// src/Login.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { axiosInstance } from './axiosInstance';

const Login = () => {
  const [login, setLogin] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleLoginFormChange = (e) => {
    const { value, name } = e.target;
    setLogin((prev) => ({ ...prev, [name]: value }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axiosInstance.post('/login', login);
      console.log(response.data);

      // ✅ Store token
      localStorage.setItem("token", response.data.token);

      // ✅ Store user data
      localStorage.setItem("user", JSON.stringify(response.data.data));

      alert(response.data.message);

      // ✅ Redirect to Dashboard
      navigate('/dashboard');

      // Clear form
      setLogin({ email: "", password: "" });

    } catch (error) {
      if(error.response && error.response.data && error.response.data.message){
        alert(error.response.data.message);
      }else{
        alert('Error occurred while logging in');
      }
    } 
  };

  return (
    <div className='w-full min-h-screen flex justify-center items-center bg-gray-100'>
      <div className='bg-white p-8 shadow-lg rounded-2xl w-full max-w-md'>
        <h2 className='text-2xl text-center font-bold text-gray-800 mb-6'>Login</h2>
        <form onSubmit={handleLoginSubmit}>
          <div className='mb-4'>
            <label className='block text-sm font-medium text-gray-700 mb-1'>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Email.."
              required
              className='w-full border px-4 py-2 rounded mt-1 focus:outline-none'
              value={login.email}
              onChange={handleLoginFormChange}
            />
          </div>

          <div className='mb-4'>
            <label className='block text-sm font-medium text-gray-700 mb-1'>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Password.."
              required
              className='w-full border px-4 py-2 rounded mt-1 focus:outline-none'
              value={login.password}
              onChange={handleLoginFormChange}
            />
          </div>

          <button
            type="submit"
            className='w-full bg-blue-700 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition'
          >
            Login
          </button>
          <p className="text-center text-sm text-gray-500 mt-4">
            Create an account. <Link to="/signup" className="text-blue-600 hover:underline">signup</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
