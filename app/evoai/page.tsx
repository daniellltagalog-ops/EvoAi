"use client";
import { useState, useRef } from "react";
import Link from "next/link";

export default function EvoAI() {
  const [messages, setMessages] = useState([{ role: "ai", text: "Hi Daniel, I'm EvoAI. Ask me anything." }]);
  const [input, setInput] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  function send(e: any) {
    e.preventDefault();
    if (!input.trim()) return;
    const q = input;
    setInput("");
    setMessages((m) => [...m, { role: "user", text: q }, { role: "ai", text: "Got it: " + q + ". I am EvoAI, how can I help you?" }]);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#6FB2FF] via-[#A8D0FF] to-[#EAF4FF] px-5 pt-5 pb-32 font-sans flex flex-col">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-[#0a3d91] font-bold">← Back</Link>
        <p className="text-[20px] font-extrabold text-[#0b1e3a]">EvoAI</p>
        <div className="w-[30px]" />
      </div>

      <div className="flex-1 mt-4 space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={msg.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <div className={msg.role === "user" ? "bg-[#0a3d91] text-white rounded-[18px] px-4 py-3 max-w-[80%] text-[14px]" : "bg-white text-black rounded-[18px] px-4 py-3 max-w-[80%] text-[14px] shadow-sm"}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={send} className="fixed bottom-4 left-3 right-3 bg-[#1a1a1a] rounded-[22px] px-3 py-3 flex items-center gap-2 shadow-lg">
        <button type="button" className="w-[38px] h-[38px] bg-white/10 rounded-full flex items-center justify-center text-white text-[22px] shrink-0">+</button>
        <button type="button" onClick={() => fileRef.current?.click()} className="w-[38px] h-[38px] bg-white/10 rounded-full flex items-center justify-center shrink-0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" />
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask EvoAI anything..." className="flex-1 bg-transparent outline-none text-white text-[15px] placeholder:text-white/50" />
        <button type="submit" className="bg-gradient-to-r from-[#7ED0C5] to-[#E87EA0] text-black font-bold px-4 py-2 rounded-full text-[14px] shrink-0">Send</button>
      </form>
    </div>
  );
}
