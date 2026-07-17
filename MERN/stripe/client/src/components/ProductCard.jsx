import axios from 'axios';
import React from 'react'

const ProductCard = ({product}) => {

    const handleCheckout = async() => {
        try {
            const response  = await axios.post('http://localhost:2000/create-checkout-session',{
                product
            })
            window.location.href = response.data.url
        } catch (error) {
            console.error(error);
            
        }
    }
  return (
    <div className='bg-white rounded-2xl shadow-lg p-6 w-80 transition hover:scale-105'>
        <img src={product.image} alt={product.name}
        className='w-64 h-64 object-cover rounded-xl mx-auto'
        />
        <h2 className='text-xl font-semibold mt-4 text-center'>{product.name}</h2>
        <p className='text-gray-600 text-center'>Rs.{product.price}</p>
        <button
        className='mt-4 w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-800 transition'
        onClick={handleCheckout}
        >Buy Now</button>
    </div>
  )
}

export default ProductCard