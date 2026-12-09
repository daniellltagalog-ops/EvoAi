"use client";
import Link from "next/link";

export default function Activity() {
  return (
    <div className="min-h-screen bg-[#eaf4ff] p-5 pb-28 font-sans">
      <Link href="/" className="text-[#0a3d91] font-bold text-[18px]">‹ Back</Link>

      <h1 className="text-[26px] font-extrabold mt-3 text-[#0b1e3a]">Activity</h1>
      <p className="text-slate-500 text-[13px]">Your EvoPay transactions</p>

      <div className="bg-[#0a3d91] rounded-[22px] p-5 mt-4 text-white">
        <p className="text-[18px] font-extrabold">EvoPay</p>
        <p className="text-white/70 text-[13px] mt-1">Balance</p>
        <p className="text-[32px] font-extrabold">₱0.00</p>
        <div className="flex gap-2 mt-3 flex-wrap">
          <Link href="/paymango-home" className="border border-white/40 px-4 py-2 rounded-full text-[13px]">+ Cash In</Link>
          <Link href="/paymango-home" className="border border-white/40 px-4 py-2 rounded-full text-[13px]">Transfer →</Link>
          <Link href="/paymango-home" className="border border-white/40 px-4 py-2 rounded-full text-[13px]">Cash Out</Link>
        </div>
      </div>

      <div className="bg-white rounded-[18px] p-4 mt-4 shadow-sm">
        <p className="font-bold text-[14px]">Cash In</p>
        <p className="text-[12px] text-slate-500">Just now • +₱100.00</p>
      </div>

      <div className="bg-white rounded-[18px] p-4 mt-3 shadow-sm">
        <p className="font-bold text-[14px]">Transfer</p>
        <p className="text-[12px] text-slate-500">Just now • -₱50.00</p>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white flex justify-around py-3 border-t">
        <Link href="/" className="text-slate-500 text-[13px]">🏠 Home</Link>
        <Link href="/" className="text-slate-500 text-[13px]">Services</Link>
        <Link href="/activity" className="text-[#0a3d91] font-bold text-[13px]">Activity</Link>
        <Link href="/paymango-home" className="text-slate-500 text-[13px]">Wallet</Link>
        <Link href="/" className="text-slate-500 text-[13px]">Profile</Link>
      </div>
    </div>
  );
}
    
