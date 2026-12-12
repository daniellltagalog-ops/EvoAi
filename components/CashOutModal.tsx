'use client'
import { useState } from 'react'

export default function CashOutModal({ onClose }: { onClose: () => void }) {
  const [amount, setAmount] = useState('')
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: '20px' }}>
      <div style={{ background: 'white', color: 'black', borderRadius: '20px', padding: '20px', width: '100%', maxWidth: '360px', textAlign: 'center' }}>
        <h2 style={{ margin: '0 0 10px 0' }}>Cash Out</h2>
        <p style={{ color: '#666', fontSize: '13px' }}>Example ra ni bro, dili tinuod nga kwarta</p>

        <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter amount" type="number" style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #ccc', marginTop: '15px', boxSizing: 'border-box' }} />

        <button onClick={() => alert(`Cash Out Example: ₱${amount}`)} style={{ marginTop: '15px', width: '100%', padding: '12px', background: '#ff4757', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold' }}>Confirm Cash Out</button>
        <button onClick={onClose} style={{ marginTop: '10px', width: '100%', padding: '12px', background: '#eee', border: 'none', borderRadius: '12px' }}>Close</button>
      </div>
    </div>
  )
}