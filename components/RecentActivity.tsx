export default function RecentActivity() {
  return (
    <div style={{ marginTop: '20px' }}>
      <h3 style={{ color: 'white' }}>Recent Activity</h3>

      <div style={{ background: '#1a2e3d', borderRadius: '12px', padding: '12px', marginTop: '10px', display: 'flex', justifyContent: 'space-between' }}>
        <span>Cash In - GCash QR</span>
        <span style={{ color: '#00e07a', fontWeight: 'bold' }}>+₱9,851.00</span>
      </div>

      <div style={{ background: '#1a2e3d', borderRadius: '12px', padding: '12px', marginTop: '10px', display: 'flex', justifyContent: 'space-between' }}>
        <span>Transfer</span>
        <span style={{ color: 'white' }}>₱0.00</span>
      </div>
    </div>
  )
}