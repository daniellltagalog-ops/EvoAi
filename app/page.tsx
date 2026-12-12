// app/page.tsx - Home FINAL, gamit na ang useWallet
"use client";
import { useState } from "react";
import { useWallet } from "../hooks/useWallet";
import BalanceCard from "../components/BalanceCard";
import RecentActivity from "../components/RecentActivity";
import BottomNav from "../components/BottomNav";
import CashInModal from "../components/CashInModal";
import CashOutModal from "../components/CashOutModal";
import TransferModal from "../components/TransferModal";

export default function Home() {
  const { balance, myFee, greenInvest, history, cashIn, cashOut, transfer } = useWallet();
  const [showCashIn, setShowCashIn] = useState(false);
  const [showCashOut, setShowCashOut] = useState(false);
  const [showTransfer, setShowTransfer] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A1F33] text-white p-4 pb-24">
      <p className="text-sm text-gray-400">Welcome back</p>
      <h1 className="text-[26px] font-bold">Andrei Deilvío</h1>

      <div className="mt-4">
        <BalanceCard balance={balance} weekGain={myFee} />
      </div>

      <div className="grid grid-cols-3 gap-3 mt-4">
        <button onClick={() => setShowCashIn(true)} className="bg-[#00D68F] py-3 rounded-xl font-bold">Cash In</button>
        <button onClick={() => setShowCashOut(true)} className="bg-white text-black py-3 rounded-xl font-bold">Cash Out</button>
        <button onClick={() => setShowTransfer(true)} className="bg-white text-black py-3 rounded-xl font-bold">Transfer</button>
      </div>

      <div className="flex gap-3 mt-4">
        <div className="bg-white text-black rounded-xl p-3 flex-1">
          <p className="text-xs text-gray-500">Imoha - 2</p>
          <p className="font-bold">₱{myFee.toFixed(2)}</p>
        </div>
        <div className="bg-white text-black rounded-xl p-3 flex-1">
          <p className="text-xs text-gray-500">Green - 3</p>
          <p className="font-bold">₱{greenInvest.toFixed(2)}</p>
        </div>
      </div>

      <RecentActivity list={history} />

      {showCashIn && <CashInModal onClose={() => setShowCashIn(false)} onConfirm={(amt) => { cashIn(amt); setShowCashIn(false); }} />}
      {showCashOut && <CashOutModal onClose={() => setShowCashOut(false)} onConfirm={(amt) => { cashOut(amt); setShowCashOut(false); }} />}
      {showTransfer && <TransferModal onClose={() => setShowTransfer(false)} onConfirm={(amt) => { transfer(amt); setShowTransfer(false); }} />}

      <BottomNav />
    </div>
  );
}