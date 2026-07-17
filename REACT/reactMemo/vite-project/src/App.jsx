import { useState } from 'react';
import Child from './Child';
import './app.css'

// react.memo is a higher order component that memoizes the result of a component and only re-renders it when its props change. It is used to optimize the performance of a component by preventing unnecessary re-renders.

function App() {
  const [count, setCount] = useState(0);
  // const [dummy, setDummy] = useState(0);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
{/*       
      <h2>Dummy: {dummy}</h2>
      <button onClick={() => setDummy(dummy + 1)}>Increment Dummy</button> */}

      <Child value="I am memoized!" />
    </div>
  );
}

export default App;
