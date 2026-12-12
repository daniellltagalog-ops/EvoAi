'use client'
export default function CashInModal({ onClose }: { onClose: () => void }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: '20px' }}>
      <div style={{ background: 'white', color: 'black', borderRadius: '20px', padding: '20px', width: '100%', maxWidth: '360px', textAlign: 'center' }}>
        <h2 style={{ margin: '0 0 5px 0' }}>Cash In via GCash</h2>
        <p style={{ color: '#666', fontSize: '13px' }}>Scan QR para mo sulod sa EvoPay</p>

        <img src="/gcash-qr.png" alt="GCash QR" style={{ width: '220px', height: '220px', objectFit: 'contain', margin: '15px auto', display: 'block', borderRadius: '12px' }} />

        <p style={{ fontSize: '13px', color: '#333' }}>I-upload ang imong GCash QR sa:</p>
        <p style={{ fontWeight: 'bold', fontSize: '13px' }}>public/gcash-qr.png</p>

        <button onClick={onClose} style={{ marginTop: '15px', width: '100%', padding: '12px', background: '#00e07a', border: 'none', borderRadius: '12px', fontWeight: 'bold' }}>Close</button>
      </div>
    </div>
  )
}