export default function Activity() {
  return (
    <div className="min-h-screen bg-[#eaf4ff] p-5 pb-28">
      <h1 className="text-[24px] font-extrabold text-[#0b1e3a]">Activity</h1>
      <p className="text-slate-500 text-[13px] mt-1">Same background as Home</p>
      <div className="bg-white rounded-[18px] p-4 mt-4 shadow-sm flex justify-between">
        <div><p className="font-bold text-[14px]">PayMango Wallet Created</p><p className="text-[12px] text-slate-500">Just now</p></div>
        <span className="font-bold">₱0.00</span>
      </div>
    </div>
  );
}
