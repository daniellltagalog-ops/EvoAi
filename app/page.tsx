"use client";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [balance] = useState(0);

  return (
    <div className="min-h-screen bg-[#eaf4ff] p-5 pb-28 font-sans">
      <div className="bg-[#eaf4ff] rounded-[12px] px-4 py-3 flex items-center">
        <span className="text-[18px]">🔍</span>
        <input placeholder="Search services" className="bg-transparent outline-none ml-2 w-full text-black placeholder:text-slate-400" />
      </div>

      <div className="bg-[#0a3d91] rounded-[22px] p-5 mt-4 text-white">
        <p className="text-[22px] font-extrabold">EvoPay</p>
        <p className="text-white/70 text-[14px] mt-2">Balance</p>
        <p className="text-[36px] font-extrabold">₱{balance.toFixed(2)}</p>
        <div className="flex gap-2 mt-3 flex-wrap">
          <Link href="/paymango-home" className="border border-white/40 px-4 py-2 rounded-full text-[14px]">+ Cash In</Link>
          <Link href="/paymango-home" className="border border-white/40 px-4 py-2 rounded-full text-[14px]">Transfer →</Link>
          <Link href="/paymango-home" className="border border-white/40 px-4 py-2 rounded-full text-[14px]">Cash Out</Link>
        </div>
      </div>

      <div className="flex justify-between items-center mt-5">
        <p className="font-extrabold text-[18px] text-[#0b1e3a]">Services</p>
        <p className="text-[#0a3d91] text-[14px]">See all</p>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-3">
        <Link href="/evoai" className="bg-[#d6e8ff] rounded-[20px] p-5 text-center">
          <p className="text-[32px]">✦</p>
          <p className="font-bold text-[#0b1e3a] mt-2">EvoAi</p>
        </Link>
        <Link href="/paymango-signup" className="bg-[#FFF3C4] rounded-[20px] p-5 text-center">
          <p className="text-[32px]">💳</p>
          <p className="font-bold text-[#3A2200] mt-2">EvoPay</p>
        </Link>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white flex justify-around py-3 border-t">
        <Link href="/" className="text-[#0a3d91] font-bold text-[13px]">🏠 Home</Link>
        <Link href="/" className="text-slate-500 text-[13px]">Services</Link>
        <Link href="/activity" className="text-slate-500 text-[13px]">Activity</Link>
        <Link href="/paymango-home" className="text-slate-500 text-[13px]">Wallet</Link>
        <Link href="/" className="text-slate-500 text-[13px]">Profile</Link>
      </div>
    </div>
  );
}
