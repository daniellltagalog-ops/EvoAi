"use client"
import { useState, useEffect } from "react"
import BalanceCard from "@/components/evopay/BalanceCard"
import ActionButtons from "@/components/evopay/ActionButtons"
import RecentActivity from "@/components/evopay/RecentActivity"
import { useWallet } from "@/hooks/useWallet"

export default function EvoPayPage() {
  const { balance, transactions, loading } = useWallet()

  if (loading) return <div className="p-4">Loading wallet...</div>

  return (
    <main className="p-4 space-y-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold">EvoPay</h1>
      <BalanceCard balance={balance} />
      <ActionButtons />
      <RecentActivity transactions={transactions} />
    </main>
  )
}