// app/page.tsx - WALAY 100 MAKITA IG OPEN
"use client";
import { useState } from "react";

export default function Home() {
  const [balance, setBalance] = useState(0);
  const [weekGain, setWeekGain] = useState(0);
  const [amount, setAmount] = useState(""); // BLANKO, walay 100
  const [showModal, setShowModal] = useState("");

  function doAction() {
    const num = Number(amount);
    if (!num) return;
    const fee = num * 0.05;
    const moSulod = num - fee;
    if (showModal === "Cash In") {
      setBalance(balance + moSulod);
      setWeekGain(weekGain + moSulod);
    }
    if (showModal === "Cash Out" || showModal === "Transfer") {
      setBalance(balance - num);
    }
    setAmount("");
    setShowModal("");
  }

  return (
    <div className="min-h-screen bg-[#0A1F33] text-white p-4">
      <h1 className="text-[32px] font-bold text-center">Wallet</h1>

      <div className="bg-white text-black rounded-[20px] p-5 mt-4">
        <p className="text-[11px]">BALANCE</p>
        <p className="text-[42px] font-bold">₱{balance.toFixed(2)}</p>
        <p className="text-[#00B686]">↗ +₱{weekGain.toFixed(2)} this week</p>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-4">
        <button onClick={() => setShowModal("Cash In")} className="bg-[#00D68F] text-black rounded-[18px] h-[110px] font-bold">Cash In</button>
        <button onClick={() => setShowModal("Transfer")} className="bg-[#0A2A44] border rounded-[18px] h-[110px] font-bold">Transfer</button>
        <button onClick={() => setShowModal("Cash Out")} className="bg-[#0A2A44] border rounded-[18px] h-[110px] font-bold">Cash Out</button>
      </div>

      <h2 className="text-[22px] font-bold mt-6">Recent Activity</h2>
      <p className="text-gray-400 text-sm mt-2">Wala pa.</p>

      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-end justify-center">
          <div className="bg-white text-black w-full rounded-t-[20px] p-5">
            <p className="font-bold text-[20px]">{showModal}</p>
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              type="number"
              placeholder="₱0" // WALAY 100, ₱0 ra
              className="w-full border rounded-xl p-3 mt-3 text-[20px]"
            />
            {amount && (
              <p className="text-sm mt-2">
                Fee: ₱{(Number(amount) * 0.05).toFixed(2)} | Mo sulod: ₱{(Number(amount) * 0.95).toFixed(2)}
              </p>
            )}
            <button onClick={doAction} className="w-full bg-[#00D68F] py-3 rounded-xl font-bold mt-3">
              Confirm {showModal}
            </button>
            <button onClick={() => setShowModal("")} className="w-full py-2 mt-2 text-gray-500">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}