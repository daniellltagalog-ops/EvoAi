"use client";
import Link from "next/link";
import { useState } from "react";

export default function ForgotPassword() {
  const [method, setMethod] = useState("email");
  const [sent, setSent] = useState(false);
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#6FB2FF] via-[#A8D0FF] to-[#EAF4FF] p-5 font-sans">
      <Link href="/login" className="text-[#0a3d91] font-bold">← Back to Log In</Link>
      <h1 className="text-[28px] font-extrabold mt-8 text-[#0b1e3a]">Forgot Password?</h1>
      <p className="text-[#0b1e3a] text-[13px]">We will send you a reset code.</p>

      <div className="flex bg-white rounded-full p-1 shadow-sm mt-5">
        <button onClick={() => setMethod("email")} className={method === "email" ? "flex-1 bg-[#0a3d91] text-white rounded-full py-2 text-[13px] font-bold" : "flex-1 text-black rounded-full py-2 text-[13px]"}>Email</button>
        <button onClick={() => setMethod("number")} className={method === "number" ? "flex-1 bg-[#0a3d91] text-white rounded-full py-2 text-[13px] font-bold" : "flex-1 text-black rounded-full py-2 text-[13px]"}>Number</button>
      </div>

      <div className="bg-white rounded-[20px] p-5 mt-3 shadow-sm space-y-3">
        {sent ? (
          <div className="text-center py-3"><p className="text-[40px]">✅</p><p className="font-bold text-black text-[16px] mt-2">Code Sent!</p><p className="text-[13px] text-slate-500 mt-1">Check your {method === "email" ? "email" : "SMS"} for the reset code.</p><Link href="/login" className="block bg-[#0a3d91] text-white text-center rounded-full py-3 font-bold text-[14px] mt-4">Back to Log In</Link></div>
        ) : (
          <>
            {method === "email" ? (
              <input placeholder="Email Address" className="w-full bg-[#F1F5F9] rounded-full px-4 py-3 outline-none text-black text-[14px] placeholder:text-slate-400" />
            ) : (
              <div className="flex gap-2"><span className="bg-[#F1F5F9] rounded-full px-4 py-3 text-black text-[14px]">+63</span><input placeholder="9XX XXX XXXX" className="flex-1 bg-[#F1F5F9] rounded-full px-4 py-3 outline-none text-black text-[14px] placeholder:text-slate-400" /></div>
            )}
            <button onClick={() => setSent(true)} className="block w-full bg-[#0a3d91] text-white text-center rounded-full py-3 font-bold text-[14px]">Send Reset Code</button>
          </>
        )}
      </div>
    </div>
  );
}
