export default function StatCard({ label, value, change, isNegative }) {
  return (
    <div className="card">
      <div style={{ fontSize: '15px', color: '#626c71', marginBottom: '8px' }}>
        {label}
      </div>
      <div style={{ fontSize: '32px', fontWeight: '600', color: '#0088ff', marginBottom: '8px' }}>
        {value}
      </div>
      <div style={{ fontSize: '12px', color: isNegative ? '#c01547' : '#31809d' }}>
        {change}
      </div>
    </div>
  );
}
