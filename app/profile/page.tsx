"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Profile() {
  const [user, setUser] = useState<any>(null);
  useEffect(() => { const u = localStorage.getItem("evoUser"); if (u) setUser(JSON.parse(u)); }, []);
  function logout() { localStorage.removeItem("evoUser"); setUser(null); window.location.href = "/"; }
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#5AA8F0] via-[#9CC8F5] to-[#EAF4FF] p-5 pb-32 font-sans">
      <Link href="/" className="text-[#0a3d91] font-bold">← Back</Link>
      <div className="flex flex-col items-center mt-6">
        <div className="w-[80px] h-[80px] bg-[#0a3d91] rounded-full flex items-center justify-center"><span className="text-white text-[36px]">👤</span></div>
        <h1 className="text-[22px] font-extrabold mt-3 text-[#0b1e3a]">{user ? user.name : "Guest"}</h1>
        <p className="text-[#0b1e3a] text-[13px]">{user ? `Logged in via ${user.method}` : "Welcome to EvoOneGo"}</p>
      </div>
      {user ? (
        <button onClick={logout} className="w-full bg-red-500 text-white rounded-full py-3 font-bold text-[14px] mt-6">Log Out</button>
      ) : (
        <div className="flex gap-3 mt-6"><Link href="/signup" className="flex-1 bg-[#0a3d91] text-white text-center rounded-full py-3 font-bold text-[14px]">Sign Up</Link><Link href="/login" className="flex-1 bg-white text-[#0a3d91] text-center rounded-full py-3 font-bold text-[14px]">Log In</Link></div>
      )}
      <div className="bg-white rounded-[18px] p-4 mt-4 shadow-sm"><p className="font-bold text-black text-[15px]">Account</p><p className="text-[12px] text-slate-500 mt-1">Status: {user ? "Logged In" : "Not logged in"}</p><p className="text-[12px] text-slate-500">Member: EvoOneGo</p></div>
      <div className="bg-white rounded-[18px] p-4 mt-3 shadow-sm"><p className="font-bold text-black text-[15px]">Settings</p><p className="text-[12px] text-slate-500 mt-1">Notifications</p><p className="text-[12px] text-slate-500">Security</p><p className="text-[12px] text-slate-500">Help</p></div>
      <div className="fixed bottom-3 left-3 right-3 bg-white rounded-[22px] shadow-lg flex justify-around py-3 px-2">
        <Link href="/" className="flex flex-col items-center text-slate-500"><span className="text-[22px]">🏠</span><span className="text-[12px]">Home</span></Link>
        <Link href="/services" className="flex flex-col items-center text-slate-500"><span className="text-[22px]">▦</span><span className="text-[12px]">Services</span></Link>
        <Link href="/activity" className="flex flex-col items-center text-slate-500"><span className="text-[22px]">🕐</span><span className="text-[12px]">Activity</span></Link>
        <Link href="/wallet" className="flex flex-col items-center text-slate-500"><span className="text-[22px]">👛</span><span className="text-[12px]">Wallet</span></Link>
        <Link href="/profile" className="flex flex-col items-center text-[#0a3d91]"><span className="text-[22px]">👤</span><span className="text-[12px] font-bold">Profile</span></Link>
      </div>
    </div>
  );
}
