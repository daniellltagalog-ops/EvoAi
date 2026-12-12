"use client"
export default function ServiceCard({ title, icon }: any){
  return (
    <div className="bg-[#131f35] rounded-2xl p-5 flex flex-col items-center gap-3">
      <div className="text-[#00e896] text-3xl">{icon}</div>
      <p className="text-white text-[13px] font-bold">{title}</p>
    </div>
  )
}