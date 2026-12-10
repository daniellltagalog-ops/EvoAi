import Link from "next/link";
export default function Notifications() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#6FB2FF] via-[#A8D0FF] to-[#EAF4FF] p-5 pb-32 font-sans">
      <Link href="/" className="text-[#0a3d91] font-bold">← Back</Link>
      <h1 className="text-[26px] font-extrabold mt-3 text-[#0b1e3a]">Notifications</h1>
      <p className="text-[#0b1e3a] text-[13px]">Your EvoOneGo updates</p>
      <div className="bg-white rounded-[18px] p-4 mt-4 shadow-sm"><p className="font-bold text-black text-[15px]">Welcome to EvoOneGo</p><p className="text-[12px] text-slate-500">Just now</p></div>
      <div className="bg-white rounded-[18px] p-4 mt-3 shadow-sm"><p className="font-bold text-black text-[15px]">Cash In Successful</p><p className="text-[12px] text-slate-500">Just now • +₱100.00</p></div>
      <div className="fixed bottom-3 left-3 right-3 bg-white rounded-[22px] shadow-lg flex justify-around py-3 px-2">
        <Link href="/" className="flex flex-col items-center text-slate-500"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L2 12h3v9h6v-6h2v6h6v-9h3z"/></svg><span className="text-[12px]">Home</span></Link>
        <Link href="/evoai" className="flex flex-col items-center text-slate-500"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/></svg><span className="text-[12px]">Services</span></Link>
        <Link href="/activity" className="flex flex-col items-center text-slate-500"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg><span className="text-[12px]">Activity</span></Link>
        <Link href="/profile" className="flex flex-col items-center text-slate-500"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6z"/></svg><span className="text-[12px]">Profile</span></Link>
      </div>
    </div>
  );
}
