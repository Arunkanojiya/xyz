import React, { useContext } from 'react'
import MyContext from './MyContext'

const Count = () => {
    const { count, handleIncrement,handleDecrement,handleReset } = useContext(MyContext)
    return (
        <div>
            <h2>{count}</h2>
            <button onClick={handleIncrement}>+</button>
            <button onClick={handleDecrement}>-</button>
            <button onClick={handleReset}>reset</button>

        </div>
    )
}

export default Count