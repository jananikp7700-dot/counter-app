import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  // Increment Function
  const increment = () => {
    setCount((prevCount) => prevCount + 1);
  };

  // Decrement Function
  const decrement = () => {
    if (count > 0) {
      setCount((prevCount) => prevCount - 1);
    }
  };

  // Reset Function
  const reset = () => {
    setCount(0);
  };

  return (
    <div className="container">
      <h1>Counter Application</h1>

      <div className="counter">{count}</div>

      <p className="message">
        {count === 0
          ? "Minimum limit reached"
          : "Counter is active"}
      </p>

      <div className="buttons">
        <button onClick={increment}>
          Increment
        </button>

        <button
          onClick={decrement}
          disabled={count === 0}
        >
          Decrement
        </button>

        <button onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;