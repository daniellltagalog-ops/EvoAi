"use client";
import Link from "next/link";
import { useState } from "react";

export default function Signup() {
  const [method, setMethod] = useState("email");
  const [showPass, setShowPass] = useState(false);
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#6FB2FF] via-[#A8D0FF] to-[#EAF4FF] p-5 font-sans">
      <Link href="/" className="text-[#0a3d91] font-bold">← Back</Link>
      <h1 className="text-[28px] font-extrabold mt-6 text-[#0b1e3a]">Create Account</h1>
      <p className="text-[#0b1e3a] text-[13px]">Join EvoOneGo - Free</p>

      <button className="w-full bg-[#1877F2] text-white rounded-full py-3 font-bold text-[14px] mt-5 flex items-center justify-center gap-2"><span className="w-[22px] h-[22px] bg-white text-[#1877F2] rounded-full flex items-center justify-center font-extrabold">f</span> Continue with Facebook</button>
      <button className="w-full bg-white text-black rounded-full py-3 font-bold text-[14px] mt-3 flex items-center justify-center gap-2 shadow-sm"><span className="text-[16px]">G</span> Continue with Google</button>

      <div className="flex items-center gap-3 my-4"><div className="flex-1 h-[1px] bg-black/10" /><p className="text-[12px] text-black/60">or sign up with</p><div className="flex-1 h-[1px] bg-black/10" /></div>

      <div className="flex bg-white rounded-full p-1 shadow-sm">
        <button onClick={() => setMethod("email")} className={method === "email" ? "flex-1 bg-[#0a3d91] text-white rounded-full py-2 text-[13px] font-bold" : "flex-1 text-black rounded-full py-2 text-[13px]"}>Email</button>
        <button onClick={() => setMethod("number")} className={method === "number" ? "flex-1 bg-[#0a3d91] text-white rounded-full py-2 text-[13px] font-bold" : "flex-1 text-black rounded-full py-2 text-[13px]"}>Number</button>
      </div>

      <div className="bg-white rounded-[20px] p-5 mt-3 shadow-sm space-y-3">
        <input placeholder="Full Name" className="w-full bg-[#F1F5F9] rounded-full px-4 py-3 outline-none text-black text-[14px] placeholder:text-slate-400" />
        {method === "email" ? (
          <input placeholder="Email Address" className="w-full bg-[#F1F5F9] rounded-full px-4 py-3 outline-none text-black text-[14px] placeholder:text-slate-400" />
        ) : (
          <div className="flex gap-2"><span className="bg-[#F1F5F9] rounded-full px-4 py-3 text-black text-[14px]">+63</span><input placeholder="9XX XXX XXXX" className="flex-1 bg-[#F1F5F9] rounded-full px-4 py-3 outline-none text-black text-[14px] placeholder:text-slate-400" /></div>
        )}
        <div className="flex items-center bg-[#F1F5F9] rounded-full pr-4"><input placeholder="Password" type={showPass ? "text" : "password"} className="flex-1 bg-transparent rounded-full px-4 py-3 outline-none text-black text-[14px] placeholder:text-slate-400" /><button type="button" onClick={() => setShowPass(!showPass)} className="text-[13px] text-black font-bold">{showPass ? "Hide" : "Show"}</button></div>
        <div className="flex items-center gap-2 px-1"><input type="checkbox" className="w-[16px] h-[16px]" /><p className="text-[11px] text-black">I agree to <Link href="/terms" className="font-bold text-[#0a3d91]">Terms & Privacy Policy</Link></p></div>
        <Link href="/" className="block bg-[#0a3d91] text-white text-center rounded-full py-3 font-bold text-[14px]">Sign Up</Link>
      </div>
      <p className="text-center mt-4 text-black text-[13px]">Already have account? <Link href="/login" className="font-bold text-[#0a3d91]">Log In</Link></p>
    </div>
  );
}
