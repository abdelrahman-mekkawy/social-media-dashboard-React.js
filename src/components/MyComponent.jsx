import { useState } from 'react';

export default function MyComponent() {
  const [count, setCount] = useState(0);

  return (
    <div className="card main-card">
      <h2 style={{ color: '#0088ff', marginBottom: '15px' }}>
        📊 الإحصائيات
      </h2>

      <div
        style={{
          display: 'flex',
          gap: '15px',
          marginBottom: '20px',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#0088ff' }}>
            1,234
          </div>
          <div style={{ fontSize: '12px', color: '#666' }}>متابعين</div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#0088ff' }}>
            456
          </div>
          <div style={{ fontSize: '12px', color: '#666' }}>يتابع</div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#0088ff' }}>
            2,891
          </div>
          <div style={{ fontSize: '12px', color: '#666' }}>تفاعلات</div>
        </div>
      </div>
    </div>
  );
}
