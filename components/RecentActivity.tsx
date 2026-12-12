export default function RecentActivity() {
  const items = [
    { title: 'Grocery - SM Market', time: 'Today, 10:24 AM', amount: '-₱1,200.00', color: '#fff', icon: '🛒' },
    { title: 'Cash In - Maya', time: 'Yesterday, 4:12 PM', amount: '+₱2,000.00', color: '#2FE8A0', icon: '↓' },
    { title: 'Transfer to Jamie R.', time: 'Yesterday, 1:08 PM', amount: '-₱500.00', color: '#fff', icon: '▭' },
  ]
  return (
    <div style={{ marginTop: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ color: 'white', fontSize: 22, margin: 0 }}>Recent Activity</h3>
        <span style={{ color: '#2FE8A0', fontSize: 14, fontWeight: 600 }}>See All</span>
      </div>
      {items.map((it) => (
        <div key={it.title} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 0' }}>
          <div style={{ width: 48, height: 48, borderRadius: '50%', border: '1px solid #2FE8A0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2FE8A0', fontSize: 20 }}>{it.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ color: 'white', fontWeight: 600, fontSize: 16 }}>{it.title}</div>
            <div style={{ color: '#8FA6B8', fontSize: 13 }}>{it.time}</div>
          </div>
          <div style={{ color: it.color, fontWeight: 700, fontSize: 16 }}>{it.amount}</div>
        </div>
      ))}
    </div>
  )
}