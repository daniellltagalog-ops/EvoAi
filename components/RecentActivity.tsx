export default function RecentActivity({ transactions }: { transactions: any[] }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-white text-[20px] font-bold">Recent Activity</h2>
        <button className="text-[#00c98a] text-[13px] font-bold">See All</button>
      </div>
      {transactions.length === 0 ? (
        <div className="bg-white/5 rounded-[16px] p-5 text-center text-slate-400 text-[13px]">
          Wala pa kay activity. Mag Cash In ka una.
        </div>
      ) : null}
    </div>
  )
}