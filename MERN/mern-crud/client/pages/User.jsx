import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const User = () => {

    const [users, serUsers] = useState([])

    useEffect(() => {
        axios.get("http://localhost:4000/api/user/get")
            .then(res => serUsers(res.data.data))
            .catch(err => console.log(err)
            )
    }, [])

    const handleDelete = (id) => {
        axios.delete("http://localhost:4000/api/user/delete/"+id)
            .then(res => {console.log(res)
                window.location.reload()
            })
            .catch(err => console.log(err))
    }

    return (
        <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
            <div className='w-50 bg-white rounded p-3'>
                <Link to="/create" className="btn btn-success">Add +</Link>
                <table className='table'>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            users.map((user, id) => {
                                return <tr>
                                    <td key={id}>{user.name}</td>
                                    <td key={id}>{user.email}</td>
                                    <td key={id}>{user.age}</td>
                                    <td>
                                        <Link to={`/update/${user._id}`} className="btn btn-success ">Edit</Link>
                                        <button className="btn btn-danger ms-2" onClick={e => handleDelete(user._id)}>Delete</button>
                                    </td>
                                </tr>
                            })
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default User