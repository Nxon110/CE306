import React, { useState } from 'react';

const UserForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert('กรุณากรอกชื่อและอีเมลให้ครบถ้วน');
      return;
    }
    setIsSubmitted(true);
    alert(`ชื่อ: ${name}\nอีเมล: ${email}`);
  };

  const handleClear = () => {
    setName('');
    setEmail('');
    setIsSubmitted(false);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>User Form Exercise</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>ชื่อ:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="กรอกชื่อของคุณ"
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>อีเมล:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="กรอกอีเมลของคุณ"
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '15px' }}>
          <button
            type="submit"
            style={{
              backgroundColor: 'green',
              color: 'white',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
            }}
          >
            Submit
          </button>

          <button
            type="button"
            onClick={handleClear}
            style={{
              backgroundColor: 'red',
              color: 'white',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
            }}
          >
            Clear
          </button>
        </div>
      </form>

      {/* กล่องแสดงผล */}
      <div
        style={{
          marginTop: '20px',
          backgroundColor: '#f9f9f9',
          padding: '15px',
          borderRadius: '5px',
          color: '#333',
          fontFamily: 'sans-serif',
        }}
      >
        <h4 style={{ fontWeight: 'bold', marginBottom: '10px' }}>ข้อมูลปัจจุบัน:</h4>
        <p>
          <strong>ชื่อ:</strong> {isSubmitted ? name : 'ยังไม่ได้กรอก'}
        </p>
        <p>
          <strong>อีเมล:</strong> {isSubmitted ? email : 'ยังไม่ได้กรอก'}
        </p>
      </div>
    </div>
  );
};

export default UserForm;
