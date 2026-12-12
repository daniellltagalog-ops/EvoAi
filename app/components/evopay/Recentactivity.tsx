"use client"
type Tx = { id: string; type: string; amount: number; date: string }

export default function RecentActivity({ transactions = [] as Tx[] }){
  return (
    <div className="space-y-3">
      <p className="text-white font-bold">Recent Activity</p>
      {transactions.length === 0 ? (
        <p className="text-[#8da0c0] text-[13px]">No transactions yet</p>
      ) : transactions.map(t => (
        <div key={t.id} className="flex justify-between bg-[#132340] p-3 rounded-xl">
          <span className="text-white text-[14px]">{t.type}</span>
          <span className="text-white font-bold">₱{t.amount}</span>
        </div>
      ))}
    </div>
  )
}