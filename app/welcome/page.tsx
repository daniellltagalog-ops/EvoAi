"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Welcome() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1800);
    return () => clearTimeout(t);
  }, []);

  if (show) {
    return (
      <div className="min-h-screen bg-[#0a3d91] flex flex-col items-center justify-center font-sans">
        <div className="w-[90px] h-[90px] bg-white rounded-[24px] flex items-center justify-center"><span className="text-[50px]">⚡</span></div>
        <p className="text-white text-[32px] font-extrabold mt-4">EvoOneGo</p>
        <p className="text-white/70 text-[13px]">All in One • AI • Cloud • Wallet</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#6FB2FF] via-[#A8D0FF] to-[#EAF4FF] p-5 flex flex-col font-sans">
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="w-[90px] h-[90px] bg-white rounded-[24px] flex items-center justify-center shadow-md"><span className="text-[50px]">⚡</span></div>
        <h1 className="text-[32px] font-extrabold text-[#0b1e3a] mt-5 text-center">Welcome to<br />EvoOneGo</h1>
        <p className="text-[#0b1e3a] text-[14px] text-center mt-2">Your AI, Cloud, and Wallet in one app.</p>
      </div>
      <div className="space-y-3 pb-5">
        <Link href="/signup" className="block bg-[#0a3d91] text-white text-center rounded-full py-4 font-bold text-[15px]">Get Started - Sign Up</Link>
        <Link href="/login" className="block bg-white text-[#0a3d91] text-center rounded-full py-4 font-bold text-[15px]">Log In</Link>
        <Link href="/" className="block text-center text-[#0b1e3a] text-[13px] font-bold">Continue as Guest</Link>
      </div>
    </div>
  );
}
