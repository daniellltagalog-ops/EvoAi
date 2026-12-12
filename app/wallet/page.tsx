"use client"
import { useWallet } from "@/hooks/useWallet"
import BalanceCard from "@/components/evopay/BalanceCard"
import ActionButtons from "@/components/evopay/ActionButtons"
import RecentActivity from "@/components/evopay/RecentActivity"

export default function WalletPage(){
  const { balance, transactions, loading } = useWallet()
  if(loading) return <div className="p-4 text-white">Loading wallet...</div>
  return (
    <main className="p-4 space-y-6 bg-[#0b1220] min-h-screen">
      <BalanceCard balance={balance} />
      <ActionButtons />
      <RecentActivity transactions={transactions} />
    </main>
  )
}