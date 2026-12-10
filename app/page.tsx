import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#6FB2FF] via-[#A8D0FF] to-[#EAF4FF] px-5 pt-5 pb-32 font-sans">
      {/* IBABAW - EvoOneGo */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-[38px] h-[38px] bg-[#0a3d91] rounded-[10px] flex items-center justify-center text-white font-extrabold text-[20px]">↗</div>
          <p className="text-[26px] font-extrabold text-[#0b1e3a]">EvoOneGo</p>
        </div>
        <div className="flex gap-3">
          <Link href="/notifications" className="text-[26px]">🔔</Link>
          <Link href="/profile" className="w-[38px] h-[38px] bg-white rounded-full flex items-center justify-center text-[20px]">👤</Link>
        </div>
      </div>

      {/* SEARCH */}
      <Link href="/evoai" className="flex items-center gap-2 bg-white rounded-[14px] px-4 py-3 mt-4 shadow-sm">
        <span className="text-[18px]">🔍</span>
        <span className="text-slate-400 text-[15px]">Search services</span>
      </Link>

      <h1 className="text-[26px] font-extrabold mt-6 text-[#0b1e3a]">Hi, Daniel 👋</h1>
      <p className="text-[#0b1e3a]/70 text-[13px]">Welcome to EvoOneGo</p>

      <Link href="/evoai" className="block bg-[#0a3d91] rounded-[22px] p-5 mt-5 text-white shadow">
        <p className="font-extrabold text-[18px]">Ask EvoAI ✨</p>
        <p className="text-white/70 text-[13px] mt-1">Chat, generate image, ask anything</p>
        <p className="bg-white text-[#0a3d91] text-center rounded-full py-2 mt-3 font-bold text-[13px]">Open EvoAI →</p>
      </Link>

      {/* UBOS - PUTI NGA PILL, WALAY WALLET, WALAY EMOJI NGA BALAY */}
      <div className="fixed bottom-3 left-3 right-3 bg-white rounded-[22px] shadow-lg flex justify-around py-3 px-2">
        <Link href="/" className="flex flex-col items-center text-[#0a3d91]">
          <span className="text-[22px]">⌂</span>
          <span className="text-[12px] font-bold">Home</span>
        </Link>
        <Link href="/evoai" className="flex flex-col items-center text-slate-500">
          <span className="text-[22px]">⊞</span>
          <span className="text-[12px]">Services</span>
        </Link>
        <Link href="/activity" className="flex flex-col items-center text-slate-500">
          <span className="text-[22px]">◷</span>
          <span className="text-[12px]">Activity</span>
        </Link>
        <Link href="/profile" className="flex flex-col items-center text-slate-500">
          <span className="text-[22px]">○</span>
          <span className="text-[12px]">Profile</span>
        </Link>
      </div>
    </div>
  );
}
