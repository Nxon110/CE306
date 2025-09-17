import React, { useState } from 'react';

// Counter Component
const Counter: React.FC = () => {
  // State สำหรับเก็บค่า count
  const [count, setCount] = useState(0);

  // ฟังก์ชันสำหรับเพิ่มค่า
  const handleIncrement = () => setCount(count + 1);

  // ฟังก์ชันสำหรับลดค่า
  const handleDecrement = () => setCount(count - 1);

  // ฟังก์ชันสำหรับรีเซ็ตค่า
  const handleReset = () => setCount(0);

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Counter Exercise - Solution</h2>

      {/* แสดงค่า count */}
      <h1 style={{ color: '#00bfff' }}>{count}</h1>

      <div style={{ margin: '20px 0' }}>
        {/* ปุ่มเพิ่ม */}
        <button onClick={handleIncrement} style={{ backgroundColor: 'green', color: 'white', marginRight: '10px', padding: '10px 20px' }}>
          + เพิ่ม
        </button>

        {/* ปุ่มลด */}
        <button onClick={handleDecrement} style={{ backgroundColor: 'red', color: 'white', marginRight: '10px', padding: '10px 20px' }}>
          - ลด
        </button>

        {/* ปุ่มรีเซ็ต */}
        <button onClick={handleReset} style={{ backgroundColor: 'orange', color: 'white', padding: '10px 20px' }}>
          🔄 Reset
        </button>
      </div>
    </div>
  );
};

export default Counter;
