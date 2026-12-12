"use client"
import Link from "next/link"
import ServiceCard from "@/components/evopay/ServiceCard"

export default function Home(){
 return (
  <main className="bg-[#0b1220] min-h-screen p-4">
   <div className="bg-[#131f35] rounded-2xl p-5">
    <p className="text-white/50 text-[12px]">Available Balance</p>
    <p className="text-white text-[32px] font-black">₱12,540.50</p>
    <div className="flex gap-3 mt-4">
     <Link href="/evopay" className="bg-[#00e896] text-black px-5 py-3 rounded-xl font-bold">Cash In</Link>
     <Link href="/evopay" className="bg-[#1c2942] text-white px-5 py-3 rounded-xl">Transfer</Link>
    </div>
   </div>
   <p className="text-white font-bold mt-6 mb-3">Services</p>
   <div className="grid grid-cols-3 gap-3">
    <ServiceCard title="EvoAi" icon="🤖" />
    <ServiceCard title="EvoCloud" icon="☁️" />
    <ServiceCard title="EvoPay" icon="₱" />
   </div>
  </main>
 )
}