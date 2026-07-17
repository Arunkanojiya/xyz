import React from 'react'
import { Route, Routes } from 'react-router-dom'
import ProductCard from './components/ProductCard'
import Success from './pages/Success'
import Cancel from './pages/Cancel'



const App = () => {
  const products = [
  {
    name: "XYZ",
    image: "https://placehold.co/600x400/png",
    price: 20
  },
  {
    name: "XYY",
    image: "https://placehold.co/600x400/jpg",
    price: 40
  },
  {
    name: "YYY",
    image: "https://placehold.co/600x400/webp",
    price: 35
  }
]


  return (
    <Routes>
      <Route path='/' element={
        <div className='min-h-screen bg-gray-200 flex flex-col items-center py-10'>
          <h1 className='text-4xl font-bold text-gray-800 mb-10'>
            Stripe Store
          </h1>
          <div className='grid grid-cols-3 gap-8'>
            {
              products.map((product, index) => (
                <ProductCard key={index} product={product} />
              ))
            }
          </div>
        </div>
      } />
      <Route path='/success' element={<Success/>}/>
      <Route path='/cancel' element={<Cancel/>}/>

    </Routes>
  )
}

export default App