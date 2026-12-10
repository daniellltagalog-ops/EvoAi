import Link from "next/link";
export default function Services() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#6FB2FF] via-[#A8D0FF] to-[#EAF4FF] p-5 pb-32 font-sans">
      <Link href="/" className="text-[#0a3d91] font-bold">← Back</Link>
      <h1 className="text-[26px] font-extrabold mt-3 text-[#0b1e3a]">Services</h1>
      <p className="text-[#0b1e3a] text-[13px]">All EvoOneGo services</p>
      <div className="grid grid-cols-2 gap-3 mt-4">
        <Link href="/evoai" className="bg-white rounded-[20px] p-4 h-[165px] flex flex-col items-center justify-center shadow-sm"><span className="text-[38px]">✨</span><p className="font-extrabold text-black text-[19px] mt-2">EvoAi</p><p className="text-[13px] text-slate-500">Chat AI</p></Link>
        <Link href="/evocloud" className="bg-white rounded-[20px] p-4 h-[165px] flex flex-col items-center justify-center shadow-sm"><span className="text-[38px]">☁️</span><p className="font-extrabold text-black text-[19px] mt-2">EvoCloud</p><p className="text-[13px] text-slate-500">Your Files</p></Link>
      </div>
      <div className="fixed bottom-3 left-3 right-3 bg-white rounded-[22px] shadow-lg flex justify-around py-3 px-2">
        <Link href="/" className="flex flex-col items-center text-slate-500"><span className="text-[22px]">🏠</span><span className="text-[12px]">Home</span></Link>
        <Link href="/services" className="flex flex-col items-center text-[#0a3d91]"><span className="text-[22px]">▦</span><span className="text-[12px] font-bold">Services</span></Link>
        <Link href="/activity" className="flex flex-col items-center text-slate-500"><span className="text-[22px]">🕐</span><span className="text-[12px]">Activity</span></Link>
        <Link href="/wallet" className="flex flex-col items-center text-slate-500"><span className="text-[22px]">👛</span><span className="text-[12px]">Wallet</span></Link>
        <Link href="/profile" className="flex flex-col items-center text-slate-500"><span className="text-[22px]">👤</span><span className="text-[12px]">Profile</span></Link>
      </div>
    </div>
  );
}
