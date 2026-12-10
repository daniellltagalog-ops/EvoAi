import Link from "next/link";
export default function Profile() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#6FB2FF] via-[#A8D0FF] to-[#EAF4FF] p-5 pb-32 font-sans">
      <Link href="/" className="text-[#0a3d91] font-bold">← Back</Link>
      <div className="flex flex-col items-center mt-6">
        <div className="w-[80px] h-[80px] bg-[#0a3d91] rounded-full flex items-center justify-center">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="white"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6z"/></svg>
        </div>
        <h1 className="text-[22px] font-extrabold mt-3 text-[#0b1e3a]">Guest</h1>
        <p className="text-[#0b1e3a] text-[13px]">Welcome to EvoOneGo</p>
      </div>

      <div className="flex gap-3 mt-6">
        <Link href="/signup" className="flex-1 bg-[#0a3d91] text-white text-center rounded-full py-3 font-bold text-[14px]">Sign Up</Link>
        <Link href="/login" className="flex-1 bg-white text-[#0a3d91] text-center rounded-full py-3 font-bold text-[14px]">Log In</Link>
      </div>

      <div className="bg-white rounded-[18px] p-4 mt-4 shadow-sm"><p className="font-bold text-black text-[15px]">Account</p><p className="text-[12px] text-slate-500 mt-1">Status: Not logged in</p><p className="text-[12px] text-slate-500">Member: EvoOneGo</p></div>
      <div className="bg-white rounded-[18px] p-4 mt-3 shadow-sm"><p className="font-bold text-black text-[15px]">Settings</p><p className="text-[12px] text-slate-500 mt-1">Notifications</p><p className="text-[12px] text-slate-500">Security</p><p className="text-[12px] text-slate-500">Help</p></div>
      <div className="fixed bottom-3 left-3 right-3 bg-white rounded-[22px] shadow-lg flex justify-around py-3 px-2">
        <Link href="/" className="flex flex-col items-center text-slate-500"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L2 12h3v9h6v-6h2v6h6v-9h3z"/></svg><span className="text-[12px]">Home</span></Link>
        <Link href="/evoai" className="flex flex-col items-center text-slate-500"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/></svg><span className="text-[12px]">Services</span></Link>
        <Link href="/activity" className="flex flex-col items-center text-slate-500"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg><span className="text-[12px]">Activity</span></Link>
        <Link href="/profile" className="flex flex-col items-center text-[#0a3d91]"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6z"/></svg><span className="text-[12px] font-bold">Profile</span></Link>
      </div>
    </div>
  );
}
