import Link from "next/link";

function Nav() {
  return (
    <div className="fixed bottom-3 left-3 right-3 bg-white rounded-[22px] shadow-lg flex justify-around py-3 px-2">
      <Link href="/" className="flex flex-col items-center text-[#0a3d91]">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L2 12h3v9h6v-6h2v6h6v-9h3z"/></svg>
        <span className="text-[12px] font-bold">Home</span>
      </Link>
      <Link href="/evoai" className="flex flex-col items-center text-slate-500">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/></svg>
        <span className="text-[12px]">Services</span>
      </Link>
      <Link href="/activity" className="flex flex-col items-center text-slate-500">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
        <span className="text-[12px]">Activity</span>
      </Link>
      <Link href="/profile" className="flex flex-col items-center text-slate-500">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6z"/></svg>
        <span className="text-[12px]">Profile</span>
      </Link>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#6FB2FF] via-[#A8D0FF] to-[#EAF4FF] px-5 pt-5 pb-32 font-sans">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-[38px] h-[38px] bg-[#0a3d91] rounded-[10px] flex items-center justify-center">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M3 11l9-8 9 8-2 1v9h-6v-6h-4v6H3z"/></svg>
          </div>
          <p className="text-[26px] font-extrabold text-[#0b1e3a]">EvoOneGo</p>
        </div>
        <div className="flex gap-3 items-center">
          <Link href="/notifications"><svg width="28" height="28" viewBox="0 0 24 24" fill="#0b1e3a"><path d="M12 2a7 7 0 0 0-7 7v5l-2 3h18l-2-3V9a7 7 0 0 0-7-7zM12 22a3 3 0 0 0 3-3H9a3 3 0 0 0 3 3z"/></svg></Link>
          <Link href="/profile" className="w-[38px] h-[38px] bg-white rounded-full flex items-center justify-center"><svg width="22" height="22" viewBox="0 0 24 24" fill="#0a3d91"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6z"/></svg></Link>
        </div>
      </div>

      <Link href="/evoai" className="flex items-center gap-2 bg-white rounded-[14px] px-4 py-3 mt-4 shadow-sm">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0a3d91" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></svg>
        <span className="text-slate-400 text-[15px]">Search services</span>
      </Link>

      <h1 className="text-[26px] font-extrabold mt-6 text-[#0b1e3a]">Hi, Daniel</h1>
      <p className="text-[#0b1e3a]/70 text-[13px]">Welcome to EvoOneGo</p>

      <Link href="/evoai" className="block bg-[#0a3d91] rounded-[22px] p-5 mt-5 text-white shadow">
        <p className="font-extrabold text-[18px]">Ask EvoAI</p>
        <p className="text-white/70 text-[13px] mt-1">Chat, generate image, ask anything</p>
        <p className="bg-white text-[#0a3d91] text-center rounded-full py-2 mt-3 font-bold text-[13px]">Open EvoAI →</p>
      </Link>
      <Nav />
    </div>
  );
}
