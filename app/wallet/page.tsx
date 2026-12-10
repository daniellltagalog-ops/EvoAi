"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const MY_GCASH = "09XX XXX XXXX"; // <-- ILISI NI SA IMONG GCASH NUMBER BRO
const MY_NAME = "EvoOneGo"; // <-- ILISI NI SA IMONG GCASH NAME

export default function Wallet() {
  const [balance, setBalance] = useState(0);
  const [amount, setAmount] = useState("");
  const [ref, setRef] = useState("");
  const [sender, setSender] = useState("");
  const [step, setStep] = useState(1);
  const [msg, setMsg] = useState("");
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const b = localStorage.getItem("evoBalance");
    if (b) setBalance(Number(b));
    const h = JSON.parse(localStorage.getItem("evoActivity") || "[]");
    setHistory(h);
  }, []);

  function goStep2() {
    const v = Number(amount);
    if (!v || v < 10) { setMsg("Minimum Cash In kay ₱10"); return; }
    if (!sender.trim()) { setMsg("Butangi imong GCash Number"); return; }
    setMsg("");
    setStep(2);
  }

  function submitRef() {
    if (!ref.trim()) { setMsg("Butangi ang GCash Reference Number"); return; }
    const v = Number(amount);
    const newBal = balance + v;
    setBalance(newBal);
    localStorage.setItem("evoBalance", String(newBal));
    const item = { text: `GCash Cash In +₱${v} - Ref: ${ref} - Pending Verify`, time: "Just now" };
    const newH = [item, ...history];
    setHistory(newH);
    localStorage.setItem("evoActivity", JSON.stringify(newH));
    setMsg("Na send na! Pending verify mi sa imong GCash Ref.");
    setStep(3);
  }

  function copyGCash() {
    navigator.clipboard.writeText(MY_GCASH);
    setMsg("Na copy na ang GCash Number!");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#5AA8F0] via-[#9CC8F5] to-[#EAF4FF] p-5 pb-32 font-sans">
      <Link href="/" className="text-[#0a3d91] font-bold">← Back</Link>
      <h1 className="text-[26px] font-extrabold mt-3 text-[#0b1e3a]">Wallet - GCash</h1>
      <p className="text-[12px] text-[#0b1e3a]">Tinuod nga GCash, dili fake nga pislit lang</p>

      <div className="bg-[#0a3d91] rounded-[22px] p-5 mt-4 text-white">
        <p className="text-white/70 text-[13px]">Your Balance</p>
        <p className="text-[32px] font-extrabold">₱{balance.toLocaleString()}</p>
      </div>

      {msg && <div className="bg-white rounded-[14px] p-3 mt-3 text-center font-bold text-[#0a3d91] text-[13px]">{msg}</div>}

      {step === 1 && (
        <div className="bg-white rounded-[20px] p-5 mt-4 shadow-sm space-y-3">
          <p className="font-bold text-black">Step 1 - Pila imong i-Cash In?</p>
          <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" placeholder="Amount ₱ - Min ₱10" className="w-full bg-[#F1F5F9] rounded-full px-4 py-3 outline-none text-black text-[14px] placeholder:text-slate-400" />
          <input value={sender} onChange={(e) => setSender(e.target.value)} placeholder="Imong GCash Number" className="w-full bg-[#F1F5F9] rounded-full px-4 py-3 outline-none text-black text-[14px] placeholder:text-slate-400" />
          <div className="flex gap-2">{[50, 100, 500, 1000].map((v) => (<button key={v} onClick={() => setAmount(String(v))} className="flex-1 bg-[#F1F5F9] rounded-full py-2 font-bold text-black text-[13px]">₱{v}</button>))}</div>
          <button onClick={goStep2} className="w-full bg-[#0a3d91] text-white rounded-full py-3 font-bold text-[14px]">Next →</button>
        </div>
      )}

      {step === 2 && (
        <div className="bg-white rounded-[20px] p-5 mt-4 shadow-sm space-y-3">
          <p className="font-bold text-black">Step 2 - Send sa GCash</p>
          <p className="text-[13px] text-black">1. Open GCash app</p>
          <p className="text-[13px] text-black">2. Send ₱{amount} sa:</p>
          <div className="bg-[#F1F5F9] rounded-[14px] p-3 flex justify-between items-center">
            <div><p className="font-bold text-black text-[15px]">{MY_GCASH}</p><p className="text-[12px] text-slate-500">{MY_NAME}</p></div>
            <button onClick={copyGCash} className="bg-[#0a3d91] text-white rounded-full px-3 py-1 text-[12px] font-bold">Copy</button>
          </div>
          <p className="font-bold text-black mt-2">Step 3 - Butangi Reference</p>
          <input value={ref} onChange={(e) => setRef(e.target.value)} placeholder="GCash Ref. No. ex: 123456789" className="w-full bg-[#F1F5F9] rounded-full px-4 py-3 outline-none text-black text-[14px] placeholder:text-slate-400" />
          <button onClick={submitRef} className="w-full bg-[#0a3d91] text-white rounded-full py-3 font-bold text-[14px]">I Sent It - Submit Ref</button>
          <button onClick={() => setStep(1)} className="w-full text-center text-[13px] font-bold text-[#0a3d91]">← Back</button>
        </div>
      )}

      {step === 3 && (
        <div className="bg-white rounded-[20px] p-5 mt-4 shadow-sm text-center">
          <p className="text-[40px]">✅</p>
          <p className="font-bold text-black">Na dawat na namo imong request!</p>
          <p className="text-[13px] text-slate-500 mt-1">I-verify namo imong Ref: {ref}</p>
          <p className="text-[13px] text-slate-500">Amount: ₱{amount}</p>
          <button onClick={() => { setStep(1); setAmount(""); setRef(""); setSender(""); }} className="w-full bg-[#0a3d91] text-white rounded-full py-3 font-bold text-[14px] mt-4">Cash In Again</button>
        </div>
      )}

      <h2 className="font-bold text-[#0b1e3a] mt-5">History</h2>
      <div className="space-y-2 mt-2">
        {history.length === 0 && <p className="text-[13px] text-black/60 bg-white rounded-[14px] p-3">Wala pay Cash In.</p>}
        {history.map((h, i) => (<div key={i} className="bg-white rounded-[14px] p-3 shadow-sm"><p className="font-bold text-black text-[13px]">{h.text}</p><p className="text-[11px] text-slate-500">{h.time}</p></div>))}
      </div>
    </div>
  );
}
