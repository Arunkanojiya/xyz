import { useState, useMemo } from 'react';
import './app.css'

function App() {
  const [number, setNumber] = useState(1);
  const [count, setCount] = useState(0);

  // useMemo is used to memoize the result of a function and only re-calculate it when its dependencies change. It is used to optimize the performance of a component by preventing unnecessary calculations.

  // 🔁 Expensive calculation (pretend it's heavy)
  const squaredNumber = useMemo(() => {
    console.log("Calculating square...");
    return number * number;
  }, [number]); // ✅ Only re-calculate when `number` changes

  return (
    <div>
      <h2>Square of {number} is {squaredNumber}</h2>
      <button onClick={() => setNumber(number + 1)}>Increment Number</button>

      <h3>Count: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
    </div>
  );
}

export default App;
