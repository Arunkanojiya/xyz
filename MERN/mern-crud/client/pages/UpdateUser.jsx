import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
const UpdateUser = () => {

    const { id } = useParams();

    const [name, setName] = useState();
    const [email, setEmail] = useState();
    const [age, setAge] = useState();
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:4000/api/user/getUser/" + id)
            .then(res => {
                console.log(res)
                setName(res.data.name)
                setEmail(res.data.email)
                setAge(res.data.age)
            }
            )
            .catch(err => console.log(err)
            )
    }, [])

    const Update = (e) =>{
        e.preventDefault();
        axios.put("http://localhost:4000/api/user/update/"+id,{name,email,age})
        .then(res => {
            console.log(res)
            navigate('/')
        })
        .catch(err => console.log(err))
    } 

    return (
        <div className='d-flex justify-content-center align-items-center vh-100 bg-primary'>
            <div className='w-50 bg-white rouded p-3'>
                <form onSubmit={Update}>
                    <h2 className='text-center'>Update User</h2>
                    <div className='mb-2'>
                        <label>Name</label>
                        <input type="text" placeholder='Enter Name..' className='form-control' 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className='mb-2'>
                        <label>Email</label>
                        <input type="text" placeholder='Enter Name..' className='form-control'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className='mb-2'>
                        <label>Age</label>
                        <input type="text" placeholder='Enter Name..' className='form-control'
                           value={age}
                           onChange={(e) => setAge(e.target.value)}
                        />
                    </div>
                    <button className='btn btn-success'>Update</button>
                </form>
            </div>
        </div>
    )
}

export default UpdateUser