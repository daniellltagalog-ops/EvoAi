"use client"
export default function ActionButtons(){
  return (
    <div className="grid grid-cols-3 gap-3">
      <button className="bg-white text-black rounded-xl py-3 font-bold">Cash In</button>
      <button className="bg-[#132340] text-white rounded-xl py-3 border border-white/10">Transfer</button>
      <button className="bg-[#132340] text-white rounded-xl py-3 border border-white/10">Cash Out</button>
    </div>
  )
}