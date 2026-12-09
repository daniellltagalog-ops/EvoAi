"use client";
import Link from "next/link";
import { useState } from "react";

export default function PayMangoSignup() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [pin, setPin] = useState("");

  return (
    <div className="min-h-screen bg-[#eaf4ff] p-5 pb-28 font-sans">
      <Link href="/evoai" className="text-[#0a3d91] font-bold text-[18px]">‹ Back</Link>
      <h1 className="text-[24px] font-extrabold mt-3 text-[#0b1e3a]">PayMango Signup</h1>
      <p className="text-slate-500 text-[13px]">Create your PayMango account</p>

      <div className="bg-white rounded-[18px] p-5 mt-4 shadow-sm">
        <p className="text-[13px] font-bold">Full Name</p>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Juan Dela Cruz" className="w-full bg-[#eaf4ff] rounded-[12px] px-4 py-3 mt-2 outline-none" />

        <p className="text-[13px] font-bold mt-4">Phone Number</p>
        <input value={number} onChange={(e) => setNumber(e.target.value)} placeholder="0917..." className="w-full bg-[#eaf4ff] rounded-[12px] px-4 py-3 mt-2 outline-none" />

        <p className="text-[13px] font-bold mt-4">Create PIN</p>
        <input value={pin} onChange={(e) => setPin(e.target.value)} placeholder="****" className="w-full bg-[#eaf4ff] rounded-[12px] px-4 py-3 mt-2 outline-none" />

        <button onClick={() => alert("Welcome to PayMango, " + name + "!")} className="w-full bg-[#0a3d91] text-white py-3 rounded-full font-bold mt-5">Create Account</button>
      </div>
    </div>
  );
}
