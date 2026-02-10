import React, { useState } from "react";

export default function CounterApp() {
  const [count, setCount] = useState(0);
  const isEven = count % 2 === 0;

  function increment() {
    if (count < 100) {
      setCount(count + 1);
    }
  }

  function decrement() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  return (
    <div>
      <button onClick={increment}>+</button>
      <span>{count}</span>
      <button onClick={decrement}>-</button>
      <p>{isEven ? "Count is even" : "Count is odd"}</p>
      <hr />
    </div>
  );
}
