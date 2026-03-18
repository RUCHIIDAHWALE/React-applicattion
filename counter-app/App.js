import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => {
    if (count > 0) setCount(count - 1);
  };
  const reset = () => setCount(0);

  return (
    <div className="app">
      <div className="card">
        <h2 className="title">Counter App</h2>

        <div className={`count ${count > 5 ? "active" : ""}`}>
          {count}
        </div>

        <div className="buttons">
          <button className="btn inc" onClick={increment}>
            ➕
          </button>
          <button className="btn dec" onClick={decrement}>
            ➖
          </button>
          <button className="btn reset" onClick={reset}>
            🔄
          </button>
        </div>

        <p className="hint">
          {count === 0 && "Start counting 🚀"}
          {count > 0 && count <= 5 && "Keep going 👍"}
          {count > 5 && "You're on fire 🔥"}
        </p>
      </div>
    </div>
  );
}

export default App;