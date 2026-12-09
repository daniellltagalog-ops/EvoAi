 "use client";
import Link from "next/link";

export default function EvoAi() {
  return (
    <div className="min-h-screen bg-[#eaf4ff] p-5 pb-28 font-sans">
      <Link href="/" className="text-[#0a3d91] font-bold text-[18px]">‹ Back</Link>
      <h1 className="text-[24px] font-extrabold mt-3 text-[#0b1e3a]">EvoAi</h1>
      <p className="text-slate-500 text-[13px]">Ask EvoAi — Demo</p>

      <div className="bg-white rounded-[18px] p-5 mt-4 shadow-sm">
        <p className="font-bold text-[15px]">Kumusta bay!</p>
        <p className="text-[13px] text-slate-500 mt-1">Unsa imong pangutana? Type diri.</p>
        <input placeholder="Type imong pangutana..." className="w-full bg-[#eaf4ff] rounded-[12px] px-4 py-3 mt-3 outline-none" />
        <button className="w-full bg-[#0a3d91] text-white py-3 rounded-full font-bold mt-3">Ask EvoAi</button>
      </div>

      <div className="bg-white rounded-[18px] p-4 mt-4 shadow-sm">
        <p className="font-bold text-[14px]">PayMango Signup</p>
        <p className="text-[12px] text-slate-500 mt-1">Wala pa kay PayMango? Mag signup ta una.</p>
        <Link href="/paymango-signup" className="block text-center bg-[#0a3d91] text-white py-2.5 rounded-full font-bold mt-3 text-[14px]">PayMango Signup →</Link>
      </div>
    </div>
  );
}
