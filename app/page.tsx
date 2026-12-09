"use client";
import { useState } from "react";

export default function EvoOneGo() {
  const [tab, setTab] = useState("Home");

  const services = [
    { name: "EvoAi", icon: "✨", link: "/evoai" },
    { name: "EvoCloud", icon: "☁️", link: "#" },
    { name: "EvoPay", icon: "💳", link: "/evopay" },
    { name: "EvoDrive", icon: "🚗", link: "#" },
    { name: "EvoShop", icon: "🛍️", link: "#" },
    { name: "EvoChat", icon: "💬", link: "#" },
    { name: "EvoHealth", icon: "🏥", link: "#" },
    { name: "EvoPay", icon: "💰", link: "/evopay" },
    { name: "EvoMail", icon: "✉️", link: "#" },
  ];

  return (
    <div className="min-h-screen bg-[#dbeafe] flex justify-center">
      <div className="w-full max-w-[430px] bg-white min-h-screen flex flex-col relative pb-24 shadow-lg">

        {/* HEADER - pareha sa pic */}
        <div className="flex items-center justify-between px-5 pt-5">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">↗</div>
            <h1 className="text-[28px] font-bold text-[#0a2a6b]">EvoOneGo</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[26px]">🔔</span>
            <span className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center text-xl">👤</span>
          </div>
        </div>

        {/* SEARCH */}
        <div className="mx-5 mt-4 bg-[#eef4ff] border border-slate-200 rounded-xl px-4 py-3 flex gap-2 items-center text-slate-500">
          <span className="text-blue-600 text-xl">🔍</span>
          <span>Search services</span>
        </div>

        {/* EVOPAY CARD - dark blue pareha sa pic - WALAY KWARTA - 0.00 RA - kay ingon ka ayaw butangi */}
        <a href="/evopay" className="block mx-5 mt-4 bg-[#0a2a6b] rounded-2xl p-4 text-white">
          <div className="flex items-center gap-2 font-bold text-lg"><span>💳</span> EvoPay</div>
          <p className="text-white/70 text-sm mt-2">Balance</p>
          <p className="text-[32px] font-bold leading-tight">₱0.00</p>
          <div className="flex gap-2 mt-3">
            <span className="border border-white/40 rounded-lg px-3 py-1.5 text-sm">⊕ Cash In</span>
            <span className="border border-white/40 rounded-lg px-3 py-1.5 text-sm">Transfer →</span>
          </div>
        </a>

        {/* SERVICES */}
        <div className="flex items-center justify-between px-5 mt-5">
          <p className="font-bold text-[22px] text-[#0a2a6b]">Services</p>
          <p className="text-blue-600">See all</p>
        </div>

        <div className="grid grid-cols-3 gap-4 px-5 mt-4">
          {services.map((s) => (
            <a key={s.name + s.icon} href={s.link} className="flex flex-col items-center">
              <div className="w-[88px] h-[88px] bg-[#a8c8f0] rounded-2xl flex items-center justify-center text-[38px]">{s.icon}</div>
              <p className="mt-2 text-[15px] font-medium">{s.name}</p>
            </a>
          ))}
        </div>

        {/* BOTTOM NAV - tanan naa - apil Profile - apil kilid */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t flex justify-around py-3 px-2 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
          {[
            { name: "Home", icon: "🏠" },
            { name: "Services", icon: "▦" },
            { name: "Activity", icon: "🕒" },
            { name: "Wallet", icon: "👛" },
            { name: "Profile", icon: "👤" },
          ].map((item) => (
            <button key={item.name} onClick={() => setTab(item.name)} className={`flex flex-col items-center text-[12px] w-[64px] ${tab === item.name ? "text-blue-600 font-bold" : "text-slate-500"}`}>
              <span className="text-[22px]">{item.icon}</span>{item.name}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
