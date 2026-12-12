// app/wallet/page.tsx - Wallet, naay imong bahin
"use client";
import { useState } from "react";

export default function WalletPage() {
  const [balance, setBalance] = useState(0);
  const [myFee, setMyFee] = useState(0); // imoha - 2
  const [greenInvest, setGreenInvest] = useState(0); // green - 3

  return (
    <div className="min-h-screen bg-[#0A1F33] text-white p-4">
      <h1 className="text-[32px] font-bold text-center">Wallet</h1>

      {/* BALANCE - pareha sa Home */}
      <div className="bg-white text-black rounded-[20px] p-5 mt-4">
        <p className="text-[11px]">BALANCE</p>
        <p className="text-[42px] font-bold">₱{balance.toFixed(2)}</p>
        <p className="text-[#00B686]">↗ +₱{greenInvest.toFixed(2)} this week</p>
      </div>

      {/* IMONG BAHIN - ikaw ra makakita ani */}
      <div className="bg-white text-black rounded-[20px] p-5 mt-4">
        <p className="font-bold text-[16px]">Akong Kita</p>
        <div className="flex justify-between mt-3">
          <p>Imoha - 2 kada 100</p>
          <p className="font-bold">₱{myFee.toFixed(2)}</p>
        </div>
        <div className="flex justify-between mt-2">
          <p>Green Invest - 3 kada 100</p>
          <p className="font-bold text-[#00B686]">₱{greenInvest.toFixed(2)}</p>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Fee FINAL: 5% - Cash In, Transfer, Cash Out pareha ra
        </p>
      </div>

      {/* Recent Activity */}
      <h2 className="text-[22px] font-bold mt-6">Recent Activity</h2>
      <p className="text-gray-400 text-sm mt-2">Wala pa.</p>
    </div>
  );
}