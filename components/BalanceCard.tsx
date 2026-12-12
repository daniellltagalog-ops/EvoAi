export default function BalanceCard({ balance }: { balance: number }) {
  return (
    <div className="bg-white rounded-[20px] p-5 shadow">
      <p className="text-[11px] tracking-[2px] text-slate-500 font-bold">BALANCE</p>
      <p className="text-[38px] font-extrabold text-[#0b1220] leading-tight">
        ₱{balance.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
      </p>
      {/* Green - sundog lang, pero 0 na */}
      <p className="text-[#00a86b] font-bold text-[13px] mt-1">↗ +₱0.00 this week</p>
    </div>
  )
}