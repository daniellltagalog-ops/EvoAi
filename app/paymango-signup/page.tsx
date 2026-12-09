"use client";
import { useState } from "react";
import Link from "next/link";

export default function PayMangoSignup() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [pin, setPin] = useState("");
  const [done, setDone] = useState(false);

  const signup = () => {
    if (!name || !number || pin.length < 4) {
      alert("Kumpletoha bay — Name + Number + PIN 4");
      return;
    }
    localStorage.setItem("paymango_name", name);
    localStorage.setItem("paymango_number", number);
    localStorage.setItem("paymango_pin", pin);
    setDone(true);
  };

  return (
    <div className="min-h-screen bg-[#eaf4ff] p-5 font-sans">
      <Link href="/" className="text-[#0a3d91] font-bold text-[18px]">‹ Back</Link>
      <h1 className="text-[24px] font-extrabold mt-3 text-[#0b1e3a]">PayMango Signup</h1>
      <p className="text-slate-500 text-[13px]">PayMango sa ta una — mag signup ta</p>

      {!done ? (
        <div className="bg-white rounded-[18px] p-5 mt-4 shadow-sm">
          <p className="text-[13px] font-bold">Pangalan</p>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Daniel" className="w-full bg-[#eaf4ff] rounded-[12px] px-4 py-3 mt-1 outline-none" />

          <p className="text-[13px] font-bold mt-3">Number — GCash Number</p>
          <input value={number} onChange={(e) => setNumber(e.target.value)} placeholder="Ex: 0917..." className="w-full bg-[#eaf4ff] rounded-[12px] px-4 py-3 mt-1 outline-none" />

          <p className="text-[13px] font-bold mt-3">PIN — 4 ka number</p>
          <input value={pin} onChange={(e) => setPin(e.target.value)} type="password" maxLength={4} placeholder="****" className="w-full bg-[#eaf4ff] rounded-[12px] px-4 py-3 mt-1 outline-none" />

          <button onClick={signup} className="w-full bg-[#0a3d91] text-white py-3 rounded-full font-bold mt-4">Create PayMango Account</button>
        </div>
      ) : (
        <div className="bg-white rounded-[18px] p-5 mt-4 text-center shadow-sm">
          <p className="text-[20px] font-extrabold text-green-600">PayMango Ready na, {name}!</p>
          <p className="text-[13px] text-slate-500 mt-2">Number: {number}</p>
          <Link href="/evopay" className="block bg-[#0a3d91] text-white py-3 rounded-full font-bold mt-4">Adto sa EvoPay →</Link>
        </div>
      )}
    </div>
  );
}
