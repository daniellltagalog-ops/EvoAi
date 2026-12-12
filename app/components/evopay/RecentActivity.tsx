"use client"
export default function RecentActivity({ transactions = [] }: any){
  if(transactions.length === 0){
    return (
      <div className="mt-4">
        <p className="text-white font-bold mb-3">Recent Activity</p>
        <div className="border border-dashed border-white/20 rounded-xl p-6 text-center bg-[#131f35]">
          <p className="text-white/50 text-[13px]">No transactions yet</p>
        </div>
      </div>
    )
  }
  return (
    <div className="mt-4 space-y-3">
      <p className="text-white font-bold">Recent Activity</p>
      {transactions.map((t:any)=>(
        <div key={t.id} className="flex justify-between items-center bg-[#131f35] p-3 rounded-xl">
          <div>
            <p className="text-white text-[14px]">{t.type} - {t.channel || 'Maya'}</p>
            <p className="text-white/50 text-[12px]">{t.date}</p>
          </div>
          <p className={t.type==='in' ? 'text-[#00e896] font-bold' : 'text-white'}>{t.type==='in' ? '+' : '-'}₱{t.amount}</p>
        </div>
      ))}
    </div>
  )
}