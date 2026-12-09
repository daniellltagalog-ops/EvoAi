"use client";
import { useState } from "react";
import Link from "next/link";

export default function EvoAi() {
  const [msgs, setMsgs] = useState([
    { from: "me", text: "A futuristic cyberpunk city in Cebu at night, neon lights, 4k" },
    { from: "ai", text: 'Here is your generated image for: "A futuristic cyberpunk city in Cebu at night, neon lights, 4k"' },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    setMsgs([...msgs, { from: "me", text: input }]);
    setInput("");
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "ai", text: "Hala, mao na diay na karon? Pagkat-on pud usahay oy, dili kay mag-rely lang ka nako! Naa pa kay ikapangutana?" }]);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#141414] text-white flex flex-col">
      {/* IBABAW - PAREHA SA PIC */}
      <div className="flex items-center justify-between px-4 py-3">
        <Link href="/" className="text-2xl">☰</Link>
        <div className="text-4xl font-extrabold bg-gradient-to-b from-blue-400 to-purple-500 bg-clip-text text-transparent">E</div>
        <button className="text-2xl">⌄</button>
      </div>

      {/* CHAT */}
      <div className="flex-1 px-4 pb-32 space-y-4 overflow-y-auto">
        {msgs.map((m, i) => (
          <div key={i} className={m.from === "me" ? "flex justify-end" : "flex justify-start"}>
            {m.from === "me" ? (
              <div className="bg-[#2B2B2B] rounded-2xl px-4 py-3 max-w-[85%]">{m.text}</div>
            ) : (
              <div className="max-w-[90%]">
                <p>{m.text}</p>
                {i === 1 && (
                  <div className="mt-3">
                    <img src="https://image.pollinations.ai/prompt/A%20futuristic%20cyberpunk%20city%20in%20Cebu%20at%20night%20neon%20lights" className="rounded-2xl w-full" />
                    <p className="text-cyan-400 mt-2 text-sm">⬇️ Open / Save Full Image</p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* UBOS - INPUT - PAREHA SA PIC */}
      <div className="fixed bottom-0 left-0 right-0 p-3 bg-[#141414]">
        <div className="bg-[#1E1E1E] rounded-3xl p-3 border border-white/10">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask EvoAi anything..."
            className="w-full bg-transparent outline-none px-2 py-1 text-white placeholder-gray-500"
          />
          <div className="flex items-center justify-between mt-2 px-1">
            <button className="text-3xl">+</button>
            <div className="flex items-center gap-4">
              <button className="text-2xl">🎤</button>
              <button className="text-2xl">📷</button>
              <button onClick={send} className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-2xl">↑</button>
            </div>
          </div>
        </div>
        <Link href="/" className="block text-center text-xs text-gray-500 mt-2">← Balik sa EvoOneGo</Link>
      </div>
    </div>
  );
}
