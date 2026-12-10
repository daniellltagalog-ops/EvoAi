"use client";
import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "min-h-screen bg-[#09090B] text-white" : "min-h-screen bg-gradient-to-b from-[#7FB3FF] to-[#EAF2FF] text-[#0F172A]"}>
      {/* HEADER */}
      <div className="flex items-center justify-between px-5 pt-5">
        <h1 className="text-[22px] font-black bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">⚡ EvoOneGo</h1>
        <div className="flex items-center gap-3">
          <button onClick={() => setDark(!dark)} className="w-9 h-9 rounded-full bg-[#1A1D29] flex items-center justify-center text-[16px]">{dark ? "☀️" : "🌙"}</button>
          <button className="w-9 h-9 rounded-full bg-[#1A1D29] flex items-center justify-center">🔔</button>
          <div className="w-9 h-9 rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] flex items-center justify-center font-bold">A</div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="px-5 mt-5">
        <div className="bg-[#1A1D29] rounded-full px-4 py-3 text-[#9CA3AF] text-[14px]">🔍 Search services</div>
      </div>

      {/* SERVICES ROW */}
      <div className="flex items-center justify-between px-5 mt-6">
        <span className="font-bold text-[16px]">Services</span>
        <Link href="/services" className="text-[#2563EB] text-[13px] font-bold">See all</Link>
      </div>

      {/* 2 BIG CARDS - SAME SIZE */}
      <div className="grid grid-cols-2 gap-3 px-5 mt-4">
        <Link href="/evoai" className="bg-[#1A1D29] rounded-[24px] p-4 h-[150px] flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-[22px]">✨</div>
            <p className="font-black text-[17px] mt-3">EvoAi</p>
            <p className="text-[#9CA3AF] text-[12px]">Chat AI</p>
          </div>
          <p className="text-cyan-400 text-right text-[12px]">✦</p>
        </Link>

        <Link href="/evocloud" className="bg-[#1A1D29] rounded-[24px] p-4 h-[150px] flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-2xl bg-blue-500/20 flex items-center justify-center text-[22px]">☁️</div>
            <p className="font-black text-[17px] mt-3">EvoCloud</p>
            <p className="text-[#9CA3AF] text-[12px]">Your Files</p>
          </div>
          <p className="text-blue-400 text-right text-[12px]">✦</p>
        </Link>
      </div>

      {/* BOTTOM NAV - 4 RA */}
      <div className="fixed bottom-4 left-4 right-4 bg-[#1A1D29] rounded-full flex justify-around py-3">
        <span className="text-[#06B6D4] font-bold">🏠 Home</span>
        <Link href="/services" className="text-[#9CA3AF]">🧩 Services</Link>
        <Link href="/activity" className="text-[#9CA3AF]">📊 Activity</Link>
        <Link href="/profile" className="text-[#9CA3AF]">👤 Profile</Link>
      </div>
      <div className="h-[90px]" />
    </div>
  );
}
