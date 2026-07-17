import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { handleError, handleSuccess } from '../utils';
import { ToastContainer } from 'react-toastify';

const Home = () => {
  const[loggedInUser,setLoggedInUser] = useState('');
  const[products,setProducts] = useState([]);


  const navigate = useNavigate();
  useEffect(()=>{
    setLoggedInUser(localStorage.getItem('loggedInUser'))
  },[])

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('loggedInUser');
    handleSuccess('User loggedOut successfully')
    setTimeout(() => {
      navigate('/login')
    },1000);
  }

  const fetchProducts = async () => {
    try {
      const url = "http://localhost:8000/products";
      const headers = {
        headers : {  
          'Authorization' : localStorage.getItem('token')
        }
      }
      const response = await fetch(url,headers);
      const result = await response.json();
      console.log(result);
      setProducts(result);
      
    } catch (error) {
        handleError(error)
    }
  }

  useEffect(()=>{
    fetchProducts()
  },[])
  return (
    <div>
      <h3>Welcome {loggedInUser}</h3>
        <div>
            {
              products.map((item,index) => (
                <ul key={index}>
                    <span>{item.name} : {item.price}</span>
                </ul>
              ))
            }
        </div>
      <button onClick={handleLogout}>Logout</button>
      <ToastContainer/> 
    </div>
  )
}

export default Home