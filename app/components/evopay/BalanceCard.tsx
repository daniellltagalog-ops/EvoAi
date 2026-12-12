"use client"

type Props = { balance: number }

export default function BalanceCard({ balance }: Props){
  return (
    <div className="bg-[#132340] rounded-[16px] p-5 text-center border border-white/5">
      <p className="text-[#8da0c0] text-[13px] tracking-wide">Available Balance</p>
      <h2 className="text-[40px] font-extrabold text-white leading-none mt-2">
        ₱{balance.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
      </h2>
      <p className="text-[#00E5A0] text-[12px] mt-2 font-medium">↗ +₱320.50 this week</p>
    </div>
  )
}