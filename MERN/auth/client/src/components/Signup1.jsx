import React, { useState } from 'react'
import { axiosInstance } from './axiosInstance';
import { Link } from 'react-router-dom';

const Signup1 = () => {

    const[signUp,setSignUp] = useState({
        firstname:"",
        lastname:"",
        email:"",
        password:"",
    })

    const handleFormChange = (e) => {
        const {value,name} = e.target;
        setSignUp((prev) => ({...prev , [name] : value}) );
    }

    const handleSubmit = async(e) => {
        e.preventDefault();

        try {
            const response = await axiosInstance.post('/signup',signUp) 
            console.log(response.data);
            alert(response.data.message)

            setSignUp({
                firstname:"",
                lastname:"",
                email:"",
                password:""
            })

        } catch (error) {
            // alert()
            // console.log(error);

            if(error.response && error.response.data && error.response.data.message){
                alert(error.response.data.message)
            }else{
                alert("Something went wrong")
            }
            
        }
    }

    return (
        <div className='w-full min-h-screen flex justify-center items-center bg-gray-100'>
            <div className='bg-white p-8 shadow-lg rounded-2xl w-full max-w-md  '>
                <h2 className='text-2xl font-bold text-center mb-4 text-gray-800'>Signup</h2>
                <form onSubmit={handleSubmit}>
                    <div className='grid grid-cols-2 gap-4'>
                        <div>
                            <label className='block text-sm font-medium mb-1 text-gray-700'>Firstname</label>
                            <input type="text" placeholder='Firstname..' name='firstname'
                                className='w-full border rounded px-4 py-2 focus:outline-none mb-1'
                                required
                                value={signUp.firstname} onChange={handleFormChange} 
                            />
                        </div>
                        <div>
                            <label className=' block text-sm font-medium mb-1 text-gray-700'>Lastname</label>
                            <input type="text" placeholder='Lastname..' name='lastname'
                                className='w-full border rounded px-4 py-2 focus:outline-none mb-1'
                                value={signUp.lastname} onChange={handleFormChange}
                            />
                        </div>
                    </div>
                    <div className='mt-4'>
                        <label className='block text-sm font-medium mb-1 text-gray-700'>Email</label>
                        <input type="email" placeholder='Email..' name='email'
                            className='w-full border rounded px-4 py-2 focus:outline-none mb-1'
                            required
                            value={signUp.email} onChange={handleFormChange}
                        />
                    </div>
                    <div className='mt-4'>
                        <label className='block text-sm font-medium mb-1 text-gray-700'>Password</label>
                        <input type="password" placeholder='Password..' name='password'
                            className='w-full border rounded px-4 py-2 focus:outline-none mb-1'
                            required
                            value={signUp.password} onChange={handleFormChange}
                        />
                    </div>
                    <div className='mt-4 text-center'>
                        <button type='submit' className='w-full border px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition'
                        >Signup</button>
                    </div>
                </form>
                <p className="text-center text-sm text-gray-500 mt-4">
                    Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
                </p>
            </div>
        </div>
    )
}

export default Signup1