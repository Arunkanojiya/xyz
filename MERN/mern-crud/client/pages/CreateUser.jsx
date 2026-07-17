import React, { useState } from 'react'
import axios from "axios"
import { useNavigate } from 'react-router-dom';

    const CreateUser = () => {
        const[name,setName] = useState();
        const[email,setEmail] = useState();
        const[age,setAge] = useState();
        const navigate = useNavigate();

        const Submit = (e) =>{
            e.preventDefault();
            axios.post("http://localhost:4000/api/user/create",{name,email,age})
            .then(res => {
                console.log(res)
                navigate('/')
            })
            .catch(err => console.log(err))
        }

    return (
    <div className='d-flex justify-content-center align-items-center vh-100 bg-primary'>
            <div className='w-50 bg-white rouded p-3'>
                <form onSubmit={Submit}>
                    <h2 className='text-center'>Add User</h2>
                    <div className='mb-2'>
                        <label>Name</label>
                        <input onChange={(e) => setName(e.target.value)} type="text" placeholder='Enter Name..' className='form-control' />
                    </div>
                    <div className='mb-2'>
                        <label>Email</label>
                        <input onChange={(e) => setEmail(e.target.value)} type="text" placeholder='Enter Name..' className='form-control' />
                    </div>
                    <div className='mb-2'>
                        <label>Age</label>
                        <input onChange={(e) => setAge(e.target.value)} type="text" placeholder='Enter Name..' className='form-control' />
                    </div>
                    <button className='btn btn-success'>Submit</button>
                </form>
            </div>
    </div>
    )
    }

export default CreateUser