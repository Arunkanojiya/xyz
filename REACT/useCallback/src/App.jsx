import { useCallback, useState } from 'react'

import './App.css'
import ChildCom from './ChildCom';


// useCallback is a hook that returns a memoized version of the callback function that only changes if one of the dependencies has changed. It is used to optimize the performance of a component by preventing unnecessary re-creations of functions.

function App() {
  const [count, setCount] = useState(0)

  const handleIncrement = useCallback(() => {
    setCount((prev) => prev + 1)
  }, [])

  // const handleIncrement = () => {
  //   setCount(prev => prev + 1)
  // }
  return (
    <>
      <div>
        <h2>{count}</h2>
        <ChildCom handleIncrement={handleIncrement}/>
    
      </div>
    </>
  )
}

export default App
