import React, { useState } from 'react';

const Counter: React.FC = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => setCount(count + 1);

  const handleDecrement = () => setCount(count - 1);

  const handleReset = () => setCount(0);

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Counter Exercise - Solution</h2>

      <h1 style={{ color: '#00bfff' }}>{count}</h1>

      <div style={{ margin: '20px 0' }}>
        <button onClick={handleIncrement} style={{ backgroundColor: 'green', color: 'white', marginRight: '10px', padding: '10px 20px' }}>
          + เพิ่ม
        </button>

        <button onClick={handleDecrement} style={{ backgroundColor: 'red', color: 'white', marginRight: '10px', padding: '10px 20px' }}>
          - ลด
        </button>

        <button onClick={handleReset} style={{ backgroundColor: 'orange', color: 'white', padding: '10px 20px' }}>
          🔄 Reset
        </button>
      </div>
    </div>
  );
};

export default Counter;
