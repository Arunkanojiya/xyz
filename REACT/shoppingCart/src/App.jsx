import React from 'react'
import Layout from '../components/Layout'
import Details from '../pages/Details'
import Home from '../pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<Home/>}/>
          <Route path='/:slug' element={<Details/>}/>
        </Route >
        <Route/>
      </Routes>
    </BrowserRouter>
  )
}

export default App