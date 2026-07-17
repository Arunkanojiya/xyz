
import React from 'react'
import './App.css'
import { Suspense } from 'react'

const Lazy = React.lazy(() => import('./components/LazyLoading'))


function App() {

  return (
    <>
      <h2>Lazy loading functionality</h2>
      <Suspense fallback={<div>Loading data.....</div>}>
        <Lazy />
      </Suspense>
    </>
  )
}

export default App
