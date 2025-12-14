import React, { useState } from 'react';


const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-card">
      <h2 className="counter-title">Counter</h2>
      <p className="counter-value">{count}</p>

      <div className="counter-actions">
        <button className="btn minus" onClick={() => setCount(count - 1)}>
          -
        </button>
        <button className="btn plus" onClick={() => setCount(count + 1)}>
          +
        </button>
      </div>
    </div>
  );
};

export default Counter;
