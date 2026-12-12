export default function BalanceCard({ balance }: { balance: number }) {
  return (
    <div style={{ background: 'white', color: 'black', borderRadius: '16px', padding: '20px' }}>
      <p style={{ fontSize: '12px', color: '#888', margin: 0 }}>AVAILABLE BALANCE</p>
      <h2 style={{ fontSize: '38px', margin: '5px 0' }}>₱{balance.toLocaleString('en-PH', { minimumFractionDigits: 2 })}</h2>
      <p style={{ color: 'green', margin: 0 }}>GCash QR Enabled</p>
      <p style={{ color: '#888', fontSize: '12px', margin: '5px 0 0 0' }}>EvoPay Wallet</p>
    </div>
  )
}