 "use client";
import Link from "next/link";

function Icon({ d }: { d: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#eaf4ff] pb-28 font-sans">
      {/* TOP */}
      <div className="flex items-center justify-between px-5 pt-5">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#0a3d91] rounded-[12px] flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M3 11l9-8 9 8-2 1-7-6-7 6-2-1zM5 10v10h14V10l-7-6-7 6z" /></svg>
          </div>
          <h1 className="text-[26px] font-extrabold text-[#0b1e3a]">EvoOneGo</h1>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/notifications" className="text-[#0a3d91]"><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a6 6 0 00-6 6v4l-2 3h16l-2-3V8a6 6 0 00-6-6zM10 19a2 2 0 004 0" /></svg></Link>
          <Link href="/profile" className="w-10 h-10 bg-[#cfe6ff] rounded-full flex items-center justify-center text-[#0a3d91]"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg></Link>
        </div>
      </div>

      {/* SEARCH */}
      <div className="mx-5 mt-4 bg-[#dbeafe] rounded-[14px] px-4 py-3 flex items-center gap-2">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a3d91" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></svg>
        <input placeholder="Search services" className="bg-transparent w-full outline-none text-[15px]" />
      </div>

      {/* EVOPAY - 0 NA */}
      <div className="mx-5 mt-4 bg-[#0a3d91] rounded-[18px] p-5 text-white">
        <p className="text-[20px] font-bold">EvoPay</p>
        <p className="text-[14px] text-white/70 mt-3">Balance</p>
        <h2 className="text-[34px] font-extrabold mt-1">₱0.00</h2>
        <div className="flex gap-2 mt-4">
          <button className="border border-white/40 px-4 py-1.5 rounded-full text-[14px] font-semibold">+ Cash In</button>
          <button className="border border-white/40 px-4 py-1.5 rounded-full text-[14px] font-semibold">Transfer →</button>
        </div>
      </div>

      {/* SERVICES - 2 RA */}
      <div className="px-5 mt-5 flex justify-between"><h3 className="text-[20px] font-extrabold">Services</h3><span className="text-blue-600">See all</span></div>
      <div className="grid grid-cols-3 gap-3 px-5 mt-3">
        <Link href="/evoai" className="flex flex-col items-center"><div className="w-[88px] h-[88px] bg-[#cfe6ff] rounded-[18px] flex items-center justify-center text-[#0a3d91]"><svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z" /></svg></div><p className="mt-2 text-[14px]">EvoAi</p></Link>
        <Link href="/evopay" className="flex flex-col items-center"><div className="w-[88px] h-[88px] bg-[#cfe6ff] rounded-[18px] flex items-center justify-center text-[#0a3d91]"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="6" width="20" height="12" rx="2" /><path d="M2 10h20" /></svg></div><p className="mt-2 text-[14px]">EvoPay</p></Link>
      </div>

      {/* BOTTOM NAV - WALAY EMOJI */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-3 px-2 z-50 text-slate-600">
        <Link href="/" className="flex flex-col items-center text-blue-700"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M3 11l9-8 9 8v10a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1V11z" /></svg><span className="text-[12px] font-bold">Home</span></Link>
        <Link href="/" className="flex flex-col items-center"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg><span className="text-[12px]">Services</span></Link>
        <Link href="/activity" className="flex flex-col items-center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg><span className="text-[12px]">Activity</span></Link>
        <Link href="/" className="flex flex-col items-center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 7h18v11H3zM18 10h2" /></svg><span className="text-[12px]">Wallet</span></Link>
        <Link href="/profile" className="flex flex-col items-center"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg><span className="text-[12px]">Profile</span></Link>
      </div>
    </div>
  );
}
