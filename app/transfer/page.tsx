"use client";
import Link from "next/link";
import { useState } from "react";

export default function Transfer() {
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [msg, setMsg] = useState("");
  function send() {
    if (!to.trim()) { setMsg("Butangi GCash number sa padalhan"); return; }
    if (!amount || Number(amount) < 10) { setMsg("Minimum ₱10"); return; }
    setMsg(`Na ready na! Send ₱${amount} sa GCash ${to} gamit imong GCash app, unya save ang Ref.`);
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#5AA8F0] via-[#9CC8F5] to-[#EAF4FF] p-5 font-sans">
      <Link href="/wallet" className="text-[#0a3d91] font-bold">← Back to Wallet</Link>
      <h1 className="text-[26px] font-extrabold mt-3 text-[#0b1e3a]">Transfer</h1>
      <p className="text-[13px] text-[#0b1e3a]">Send sa GCash sa uban</p>
      {msg && <div className="bg-white rounded-[14px] p-3 mt-4 text-center font-bold text-[#0a3d91] text-[13px]">{msg}</div>}
      <div className="bg-white rounded-[20px] p-5 mt-4 shadow-sm space-y-3">
        <input value={to} onChange={(e) => setTo(e.target.value)} placeholder="GCash Number sa padalhan" className="w-full bg-[#F1F5F9] rounded-full px-4 py-3 outline-none text-black text-[14px] placeholder:text-slate-400" />
        <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" placeholder="Amount ₱" className="w-full bg-[#F1F5F9] rounded-full px-4 py-3 outline-none text-black text-[14px] placeholder:text-slate-400" />
        <button onClick={send} className="w-full bg-[#0a3d91] text-white rounded-full py-3 font-bold text-[14px]">Transfer Now</button>
      </div>
    </div>
  );
}
