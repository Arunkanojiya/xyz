import { useState } from "react";

function App1() {
  const [number, setNumber] = useState(1);
  const [count, setCount] = useState(0);

  // ❌ This calculation runs on EVERY re-render
  //  
  const squared = (() => {
    console.log("⚠️ Recalculating square...");
    return number * number;
  })();

  return (
    <div>
      <h2>Square: {squared}</h2>
      <button onClick={() => setNumber(n => n + 1)}>
        Increment Number
      </button>

      <h3>Unrelated Count: {count}</h3>
      <button onClick={() => setCount(c => c + 1)}>
        Increment Count
      </button>
    </div>
  );
}

export default App1;
