"use client"
import { useState } from "react"
import BalanceCard from "@/components/BalanceCard"
import RecentActivity from "@/components/RecentActivity"
import BottomNav from "@/components/BottomNav"

export default function WalletPage(){
  const [balance] = useState(0)
  const [transactions] = useState<any[]>([])

  return (
    <main className="min-h-screen bg-[#0b1220] pb-32 relative">
      {/* Green glow sa taas - same color */}
      <div className="absolute top-0 left-0 right-0 h-[180px] bg-gradient-to-b from-[#00c98a]/40 to-transparent pointer-events-none" />

      {/* TOP - Wallet + Bell + Profile mag tapad */}
      <div className="relative flex items-center justify-between px-5 pt-5">
        <div className="w-10" />
        <h1 className="text-white text-[28px] font-bold">Wallet</h1>
        <div className="flex items-center gap-3">
          <button className="text-white text-[22px]">🔔</button>
          <div className="w-10 h-10 rounded-full border border-white/60 flex items-center justify-center text-white text-[18px]">○</div>
        </div>
      </div>

      <div className="px-4 mt-4 space-y-5">
        <BalanceCard balance={balance} />
        
        {/* Cash In / Transfer / Cash Out - sakto na */}
        <div className="grid grid-cols-3 gap-3">
          <button className="bg-[#00c98a] rounded-[18px] py-5 flex flex-col items-center gap-2">
            <span className="text-[24px]">💳</span>
            <span className="text-black font-bold text-[14px]">Cash In</span>
          </button>
          <button className="bg-white/5 border border-[#00c98a]/40 rounded-[18px] py-5 flex flex-col items-center gap-2">
            <span className="text-[24px] text-[#00c98a]">⇄</span>
            <span className="text-white font-bold text-[14px]">Transfer</span>
          </button>
          <button className="bg-white/5 border border-[#00c98a]/40 rounded-[18px] py-5 flex flex-col items-center gap-2">
            <span className="text-[24px] text-[#00c98a]">⬆️</span>
            <span className="text-white font-bold text-[14px]">Cash Out</span>
          </button>
        </div>

        <RecentActivity transactions={transactions} />
      </div>

      <BottomNav />
    </main>
  )
}