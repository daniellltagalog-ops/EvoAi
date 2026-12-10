"use client";
import Link from "next/link";
import { useState } from "react";

export default function Login() {
  const [method, setMethod] = useState("email");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");

  function doLogin(type: string) {
    setError("");
    if (type === "email") {
      if (!email.trim() || !password.trim()) { setError("Please fill Email and Password"); return; }
      setLoading("Logging in with Email...");
      setTimeout(() => { localStorage.setItem("evoUser", JSON.stringify({ name: email.split("@")[0], method: "Email" })); window.location.href = "/"; }, 1000);
    }
    if (type === "number") {
      if (!number.trim() || !password.trim()) { setError("Please fill Number and Password"); return; }
      setLoading("Logging in with Number...");
      setTimeout(() => { localStorage.setItem("evoUser", JSON.stringify({ name: "+63 " + number, method: "Number" })); window.location.href = "/"; }, 1000);
    }
    if (type === "facebook") {
      setLoading("Connecting to Facebook...");
      setTimeout(() => { localStorage.setItem("evoUser", JSON.stringify({ name: "Facebook User", method: "Facebook" })); window.location.href = "/"; }, 1200);
    }
    if (type === "google") {
      setLoading("Connecting to Google...");
      setTimeout(() => { localStorage.setItem("evoUser", JSON.stringify({ name: "Gmail User", method: "Google" })); window.location.href = "/"; }, 1200);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#5AA8F0] via-[#9CC8F5] to-[#EAF4FF] p-5 font-sans">
      <Link href="/" className="text-[#0a3d91] font-bold">← Back</Link>
      <h1 className="text-[28px] font-extrabold mt-6 text-[#0b1e3a]">Welcome Back</h1>
      <p className="text-[#0b1e3a] text-[13px]">Log in to EvoOneGo</p>

      {loading && <div className="bg-white rounded-[14px] p-3 mt-4 text-center font-bold text-[#0a3d91] text-[14px]">⏳ {loading}</div>}
      {error && <div className="bg-red-100 text-red-600 rounded-[14px] p-3 mt-4 text-center font-bold text-[13px]">{error}</div>}

      <button onClick={() => doLogin("facebook")} className="w-full bg-[#1877F2] text-white rounded-full py-3 font-bold text-[14px] mt-5 flex items-center justify-center gap-2"><span className="w-[22px] h-[22px] bg-white text-[#1877F2] rounded-full flex items-center justify-center font-extrabold">f</span> Continue with Facebook</button>
      <button onClick={() => doLogin("google")} className="w-full bg-white text-black rounded-full py-3 font-bold text-[14px] mt-3 flex items-center justify-center gap-2 shadow-sm"><span className="text-[16px]">G</span> Continue with Google</button>

      <div className="flex items-center gap-3 my-4"><div className="flex-1 h-[1px] bg-black/10" /><p className="text-[12px] text-black/60">or log in with</p><div className="flex-1 h-[1px] bg-black/10" /></div>

      <div className="flex bg-white rounded-full p-1 shadow-sm">
        <button onClick={() => setMethod("email")} className={method === "email" ? "flex-1 bg-[#0a3d91] text-white rounded-full py-2 text-[13px] font-bold" : "flex-1 text-black rounded-full py-2 text-[13px]"}>Email</button>
        <button onClick={() => setMethod("number")} className={method === "number" ? "flex-1 bg-[#0a3d91] text-white rounded-full py-2 text-[13px] font-bold" : "flex-1 text-black rounded-full py-2 text-[13px]"}>Number</button>
      </div>

      <div className="bg-white rounded-[20px] p-5 mt-3 shadow-sm space-y-3">
        {method === "email" ? (
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" className="w-full bg-[#F1F5F9] rounded-full px-4 py-3 outline-none text-black text-[14px] placeholder:text-slate-400" />
        ) : (
          <div className="flex gap-2"><span className="bg-[#F1F5F9] rounded-full px-4 py-3 text-black text-[14px]">+63</span><input value={number} onChange={(e) => setNumber(e.target.value)} placeholder="9XX XXX XXXX" className="flex-1 bg-[#F1F5F9] rounded-full px-4 py-3 outline-none text-black text-[14px] placeholder:text-slate-400" /></div>
        )}
        <div className="flex items-center bg-[#F1F5F9] rounded-full pr-4"><input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type={showPass ? "text" : "password"} className="flex-1 bg-transparent rounded-full px-4 py-3 outline-none text-black text-[14px] placeholder:text-slate-400" /><button type="button" onClick={() => setShowPass(!showPass)} className="text-[13px] text-black font-bold">{showPass ? "Hide" : "Show"}</button></div>
        <Link href="/forgot-password" className="block text-right text-[12px] font-bold text-[#0a3d91]">Forgot Password?</Link>
        <button onClick={() => doLogin(method)} className="block w-full bg-[#0a3d91] text-white text-center rounded-full py-3 font-bold text-[14px]">Log In</button>
      </div>
      <p className="text-center mt-4 text-black text-[13px]">No account? <Link href="/signup" className="font-bold text-[#0a3d91]">Sign Up</Link></p>
    </div>
  );
}
