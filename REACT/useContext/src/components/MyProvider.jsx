import React, { useState } from 'react'
import MyContext from './MyContext';

  // const MyContext = createContext();


function MyProvider({children}) {

   const [count,setCount] = useState(0);
   const handleIncrement = () => {
    setCount(count + 1);
   }
   const handleDecrement = () => {
    setCount(count - 1);
   }
   const handleReset = () => {
    setCount(0);
   }

  return (
    <MyContext.Provider value={{count,handleIncrement,handleDecrement,handleReset}}>
        {children}
    </MyContext.Provider>
  )
}

export default MyProvider;  