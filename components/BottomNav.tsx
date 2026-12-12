import Link from "next/link"
export default function BottomNav(){
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0b1220] border-t border-white/10 flex justify-around py-3">
      <Link href="/" className="flex flex-col items-center text-[#00c98a]">
        {/* BALAY nga icon, dili emoji */}
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 12h3v9h6v-6h2v6h6v-9h3L12 2z"/></svg>
        <span className="text-[11px] font-bold">Home</span>
      </Link>
      <Link href="/wallet" className="flex flex-col items-center text-slate-400">
        <span className="text-[20px]">≈</span><span className="text-[11px]">Stats</span>
      </Link>
      <Link href="/wallet" className="flex flex-col items-center text-slate-400">
        <span className="text-[20px]">≡</span><span className="text-[11px]">Cards</span>
      </Link>
      <Link href="/profile" className="flex flex-col items-center text-slate-400">
        <span className="text-[20px]">○</span><span className="text-[11px]">Profile</span>
      </Link>
    </div>
  )
}