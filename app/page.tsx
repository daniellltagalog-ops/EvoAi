"use client";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#6FB2FF] via-[#A8D0FF] to-[#EAF4FF] px-5 pt-5 pb-32 font-sans">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-[36px] h-[36px] bg-[#2B5BD7] rounded-[10px] flex items-center justify-center"><span className="text-white font-extrabold text-[20px]">⚡</span></div>
          <p className="text-[22px] font-extrabold text-[#0b1e3a]">EvoOneGo</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/notifications"><span className="text-[22px]">🔔</span></Link>
          <Link href="/profile"><div className="w-[36px] h-[36px] bg-white rounded-full flex items-center justify-center"><span className="text-[18px]">👤</span></div></Link>
        </div>
      </div>

      <div className="bg-white rounded-full px-4 py-3 mt-4 flex items-center gap-2 shadow-sm">
        <span className="text-[18px]">🔍</span>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search services" className="flex-1 bg-transparent outline-none text-black text-[15px] placeholder:text-slate-400" />
      </div>

      <div className="flex gap-3 mt-4">
        <Link href="/signup" className="flex-1 bg-[#0a3d91] text-white text-center rounded-full py-3 font-bold text-[14px]">Sign Up</Link>
        <Link href="/login" className="flex-1 bg-white text-[#0a3d91] text-center rounded-full py-3 font-bold text-[14px]">Log In</Link>
      </div>

      <p className="font-extrabold text-black text-[16px] mt-6">Services</p>
      <div className="grid grid-cols-2 gap-3 mt-3">
        <Link href="/evoai" className="bg-white rounded-[20px] p-4 h-[165px] flex flex-col items-center justify-center shadow-sm relative overflow-hidden">
          <div className="absolute -top-4 -left-4 w-[60px] h-[60px] bg-[#A78BFA] rounded-full opacity-40" />
          <span className="text-[38px]">✨</span>
          <p className="font-extrabold text-black text-[19px] mt-2">EvoAi</p>
          <p className="text-[13px] text-slate-500">Chat AI</p>
          <span className="absolute bottom-2 right-3 text-[#A78BFA] text-[20px]">✦</span>
        </Link>
        <Link href="/evocloud" className="bg-white rounded-[20px] p-4 h-[165px] flex flex-col items-center justify-center shadow-sm relative overflow-hidden">
          <div className="absolute -top-4 -left-4 w-[60px] h-[60px] bg-[#3B82F6] rounded-full opacity-40" />
          <span className="text-[38px]">☁️</span>
          <p className="font-extrabold text-black text-[19px] mt-2">EvoCloud</p>
          <p className="text-[13px] text-slate-500">Your Files</p>
          <span className="absolute bottom-2 right-3 text-[#93C5FD] text-[20px]">✦</span>
        </Link>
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
