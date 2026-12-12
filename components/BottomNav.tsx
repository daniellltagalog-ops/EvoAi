'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function BottomNav() {
  const path = usePathname()
  const tabs = [
    { href: '/', label: 'Home', active: path === '/' },
    { href: '/stats', label: 'Stats', active: path === '/stats' },
    { href: '/cards', label: 'Cards', active: path === '/cards' },
    { href: '/grocery', label: 'Grocery', active: path === '/grocery' },
    { href: '/profile', label: 'Profile', active: path === '/profile' },
  ]
  const color = (a: boolean) => a ? '#2FE8A0' : '#8FA6B8'
  return (
    <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#0F2A3A', borderTop: '1px solid #1E3A4A', padding: '10px 0 18px 0', display: 'flex', justifyContent: 'space-around', zIndex: 50 }}>
      {tabs.map((t) => (
        <Link key={t.href} href={t.href} style={{ textDecoration: 'none', textAlign: 'center', color: color(t.active) }}>
          <div style={{ width: 28, height: 28, margin: '0 auto' }}>
            {t.label === 'Home' && <svg viewBox="0 0 24 24" fill={color(t.active)}><path d="M12 2L2 12h3v9h6v-6h2v6h6v-9h3L12 2z"/></svg>}
            {t.label === 'Stats' && <svg viewBox="0 0 24 24" fill="none" stroke={color(t.active)} strokeWidth="2.5" strokeLinecap="round"><path d="M6 4c3 3-3 5 0 8s-3 5 0 8M14 4c3 3-3 5 0 8s-3 5 0 8"/></svg>}
            {t.label === 'Cards' && <svg viewBox="0 0 24 24" fill={color(t.active)}><path d="M3 5h18v3H3zM3 10h18v3H3zM3 15h18v3H3z"/></svg>}
            {t.label === 'Grocery' && <svg viewBox="0 0 24 24" fill="none" stroke={color(t.active)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h2l2.5 12h11L21 7H6"/><circle cx="9" cy="20" r="1.5" fill={color(t.active)}/><circle cx="17" cy="20" r="1.5" fill={color(t.active)}/></svg>}
            {t.label === 'Profile' && <svg viewBox="0 0 24 24" fill="none" stroke={color(t.active)} strokeWidth="2"><path d="M12 11a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.5-6 8-6s8 2 8 6"/></svg>}
          </div>
          <div style={{ fontSize: 12, fontWeight: t.active ? 700 : 400, marginTop: 2 }}>{t.label}</div>
        </Link>
      ))}
    </div>
  )
}