"use client";
import { useState } from "react";

export default function Home() {
  const [tab, setTab] = useState("Home");
  const apps = [
    { name: "EvoAi", icon: "✨" },
    { name: "EvoCloud", icon: "☁️" },
    { name: "EvoDrive", icon: "🚗" },
    { name: "EvoShop", icon: "🛍️" },
    { name: "EvoChat", icon: "💬" },
    { name: "EvoHealth", icon: "💙" },
    { name: "EvoPlay", icon: "🎮" },
    { name: "EvoMail", icon: "✉️" },
  ];
  return (
    <div className="min-h-screen bg-[#EAF2FF] text-[#0A2A6B] pb-24">
      <div className="flex items-center justify-between px-4 pt-4">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-700 rounded-xl flex items-center justify-center text-white text-xl font-bold">↗</div>
          <h1 className="text-2xl font-extrabold">EvoOneGo</h1>
        </div>
        <div className="flex gap-3">
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-2xl shadow">🔔</button>
          <button className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center text-2xl">👤</button>
        </div>
      </div>
      <div className="px-4 mt-4">
        <input placeholder="🔍  Search services" className="w-full bg-[#D6E4F7] rounded-xl px-4 py-3 text-black outline-none" />
      </div>
      <div className="mx-4 mt-4 bg-[#0A3A8C] rounded-2xl p-5 text-white">
        <p className="font-bold text-xl">Welcome bay!</p>
        <p className="text-white/80 mt-1">Asa man ta karon? Pili lang sa Services.</p>
      </div>
      <div className="px-4 mt-5">
        <h2 className="text-xl font-extrabold">Services</h2>
        <div className="grid grid-cols-3 gap-4 mt-4">
          {apps.map((a) => (
            <button key={a.name} className="flex flex-col items-center gap-2">
              <div className="w-[80px] h-[80px] bg-[#B8D4F5] rounded-2xl flex items-center justify-center text-4xl">{a.icon}</div>
              <span className="text-black font-medium">{a.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-3">
        {["Home", "Services", "Activity"].map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`flex flex-col items-center text-xs font-bold ${tab === t ? "text-blue-800" : "text-gray-500"}`}>
            <span className="text-2xl">{t === "Home" ? "🏠" : t === "Services" ? "⊞" : "🕒"}</span>
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
