"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Activity() {
  const [list, setList] = useState<any[]>([]);
  useEffect(() => { const a = JSON.parse(localStorage.getItem("evoActivity") || "[]"); if (a.length === 0) setList([{ text: "Welcome to EvoOneGo", time: "Just now" }, { text: "Cash In +₱100.00", time: "Sample" }]); else setList(a); }, []);
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#5AA8F0] via-[#9CC8F5] to-[#EAF4FF] p-5 pb-32 font-sans">
      <Link href="/" className="text-[#0a3d91] font-bold">← Back</Link>
      <h1 className="text-[26px] font-extrabold mt-3 text-[#0b1e3a]">Activity</h1>
      <p className="text-[#0b1e3a] text-[13px]">Your real EvoOneGo activity</p>
      <div className="space-y-3 mt-4">{list.map((x, i) => (<div key={i} className="bg-white rounded-[18px] p-4 shadow-sm"><p className="font-bold text-black text-[15px]">{x.text}</p><p className="text-[12px] text-slate-500">{x.time}</p></div>))}</div>
      <div className="fixed bottom-3 left-3 right-3 bg-white rounded-[22px] shadow-lg flex justify-around py-3 px-2">
        <Link href="/" className="flex flex-col items-center text-slate-500"><span className="text-[22px]">🏠</span><span className="text-[12px]">Home</span></Link>
        <Link href="/services" className="flex flex-col items-center text-slate-500"><span className="text-[22px]">▦</span><span className="text-[12px]">Services</span></Link>
        <Link href="/activity" className="flex flex-col items-center text-[#0a3d91]"><span className="text-[22px]">🕐</span><span className="text-[12px] font-bold">Activity</span></Link>
        <Link href="/wallet" className="flex flex-col items-center text-slate-500"><span className="text-[22px]">👛</span><span className="text-[12px]">Wallet</span></Link>
        <Link href="/profile" className="flex flex-col items-center text-slate-500"><span className="text-[22px]">👤</span><span className="text-[12px]">Profile</span></Link>
      </div>
    </div>
  );
}
