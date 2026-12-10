"use client";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#5AA8F0] via-[#9CC8F5] to-[#EAF4FF] px-5 pt-5 pb-32 font-sans">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-[40px] h-[40px] flex items-center justify-center">
            <svg width="40" height="40" viewBox="0 0 100 100" fill="none">
              <path d="M50 5 L90 28 L90 72 L50 95 L10 72 L10 28 Z" fill="url(#logoG)" />
              <path d="M28 38 L62 30 L45 52 L72 55 L30 68 L42 52 Z" fill="white" />
              <defs><linearGradient id="logoG" x1="0" y1="0" x2="100" y2="100"><stop stopColor="#3B82F6" /><stop offset="1" stopColor="#1E40AF" /></linearGradient></defs>
            </svg>
          </div>
          <p className="text-[26px] font-extrabold text-[#0b1e3a]">EvoOneGo</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/notifications"><span className="text-[26px]">🔔</span></Link>
          <Link href="/profile"><div className="w-[38px] h-[38px] bg-white/80 rounded-full flex items-center justify-center"><span className="text-[20px]">👤</span></div></Link>
        </div>
      </div>

      <div className="bg-white rounded-[14px] px-4 py-3 mt-4 flex items-center gap-2 shadow-sm">
        <span className="text-[20px]">🔍</span>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search services" className="flex-1 bg-transparent outline-none text-black text-[16px] placeholder:text-slate-400" />
      </div>

      <h1 className="text-[30px] font-extrabold mt-6 text-[#0b1e3a]">Hi, Welcome 👋</h1>
      <p className="text-[#0b1e3a] text-[14px]">Welcome to EvoOneGo</p>

      <Link href="/evoai" className="block bg-[#0a3d91] rounded-[22px] p-5 mt-4">
        <p className="text-white text-[22px] font-extrabold">Ask EvoAI ✨</p>
        <p className="text-white/70 text-[13px] mt-1">Chat, generate image, ask anything - Agent nga bright</p>
        <p className="bg-white text-[#0a3d91] text-center rounded-full py-3 font-bold text-[14px] mt-4">Open EvoAI →</p>
      </Link>

      <Link href="/evocloud" className="block bg-white rounded-[22px] p-5 mt-3 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-black text-[20px] font-extrabold">☁️ EvoCloud</p>
            <p className="text-slate-500 text-[13px] mt-1">Save your files, photos, safe in cloud</p>
            <p className="text-[#0a3d91] font-bold text-[13px] mt-2">Open EvoCloud →</p>
          </div>
          <p className="text-[40px]">☁️</p>
        </div>
      </Link>

      <div className="grid grid-cols-2 gap-3 mt-3">
        <Link href="/wallet" className="bg-white rounded-[18px] p-4 shadow-sm"><p className="text-[28px]">👛</p><p className="font-bold text-black text-[15px] mt-1">Wallet</p><p className="text-[12px] text-slate-500">Balance & Transfer</p></Link>
        <Link href="/services" className="bg-white rounded-[18px] p-4 shadow-sm"><p className="text-[28px]">▦</p><p className="font-bold text-black text-[15px] mt-1">Services</p><p className="text-[12px] text-slate-500">All services</p></Link>
      </div>

      <div className="flex gap-3 mt-4">
        <Link href="/signup" className="flex-1 bg-[#0a3d91] text-white text-center rounded-full py-3 font-bold text-[14px]">Sign Up</Link>
        <Link href="/login" className="flex-1 bg-white text-[#0a3d91] text-center rounded-full py-3 font-bold text-[14px]">Log In</Link>
      </div>

      <div className="fixed bottom-3 left-3 right-3 bg-white rounded-[22px] shadow-lg flex justify-around py-3 px-2">
        <Link href="/" className="flex flex-col items-center text-[#0a3d91]"><span className="text-[22px]">🏠</span><span className="text-[12px] font-bold">Home</span></Link>
        <Link href="/services" className="flex flex-col items-center text-slate-500"><span className="text-[22px]">▦</span><span className="text-[12px]">Services</span></Link>
        <Link href="/activity" className="flex flex-col items-center text-slate-500"><span className="text-[22px]">🕐</span><span className="text-[12px]">Activity</span></Link>
        <Link href="/wallet" className="flex flex-col items-center text-slate-500"><span className="text-[22px]">👛</span><span className="text-[12px]">Wallet</span></Link>
        <Link href="/profile" className="flex flex-col items-center text-slate-500"><span className="text-[22px]">👤</span><span className="text-[12px]">Profile</span></Link>
      </div>
    </div>
  );
}
