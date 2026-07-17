import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {ToastContainer} from 'react-toastify'
import { handleError, handleSuccess } from '../utils'
const Signup = () => {

  const [signupInfo,setSignupInfo] = useState({
    name:'',
    email:'',
    password:'',
  })

  const navigate = useNavigate();

  const handleChange = (e) => {
    const {name, value} = e.target;
    console.log(name , value);
    const copySignupInfo = {...signupInfo};
    copySignupInfo[name] = value;
    setSignupInfo(copySignupInfo);
    
  }
  console.log(signupInfo);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    const {name,email,password} = signupInfo;
    if(!name || !email || !password){
      return handleError("All fields are required")
    }
    try{
      const url = "http://localhost:8000/auth/signup";
      const response = await fetch(url,{
        method:"POST",
        headers:{
          "Content-Type":"application/json",
          
        },
        body:JSON.stringify(signupInfo)
      });
      const result = await response.json();
      console.log(result);

      const {success,message,error} = result;

      if(success){
        handleSuccess(message); 
        setTimeout(()=>{
          navigate('/login')
        },
        1000
      )
      }else if(error){
        const details = error?.details[0].message;
        handleError(details);
      }
      else if(!success){
        handleSuccess(message)
      }
      
    }
    catch(error){
      handleError(error)
    }

    
  }

  return (
    <div className="container">
      <h1>Signup</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            onChange={handleChange}
            type="text"
            name='name'
            autoFocus
            placeholder='Enter Your Name...'
            value={signupInfo.name}
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            onChange={handleChange}
            type="email"
            name='email'
            placeholder='Enter Your Email...'
            value={signupInfo.email}
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            onChange={handleChange}
            type="password"
            name='password'
            placeholder='Enter Your Password...'
            value={signupInfo.password}
          />
        </div>
        <button type='submit'>Signup</button>
        <span>Already have an account</span>
          <Link to="/login">Login</Link>
      </form>
      <ToastContainer />
    </div>
  )
}

export default Signup