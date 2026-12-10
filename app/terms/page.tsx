import Link from "next/link";
export default function Terms() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#6FB2FF] via-[#A8D0FF] to-[#EAF4FF] p-5 pb-20 font-sans">
      <Link href="/signup" className="text-[#0a3d91] font-bold">← Back</Link>
      <h1 className="text-[26px] font-extrabold mt-3 text-[#0b1e3a]">Terms & Privacy</h1>
      <p className="text-[#0b1e3a] text-[13px]">EvoOneGo - Last updated 2026</p>
      <div className="bg-white rounded-[20px] p-5 mt-4 shadow-sm space-y-4">
        <div><p className="font-bold text-black text-[15px]">1. Terms of Use</p><p className="text-[13px] text-slate-600 mt-1">By using EvoOneGo, you agree to use the app fairly. Do not misuse EvoAI, EvoCloud, or Wallet features. You are responsible for your account and password.</p></div>
        <div><p className="font-bold text-black text-[15px]">2. Privacy Policy</p><p className="text-[13px] text-slate-600 mt-1">We only collect your name, email or number to create your account. Your files in EvoCloud are private. We do not sell your personal data.</p></div>
        <div><p className="font-bold text-black text-[15px]">3. EvoAI</p><p className="text-[13px] text-slate-600 mt-1">EvoAI helps you chat and create images. AI answers may not always be perfect, please check important information.</p></div>
        <div><p className="font-bold text-black text-[15px]">4. Wallet</p><p className="text-[13px] text-slate-600 mt-1">Wallet balance is for demo and in-app use. Always check your transactions in Activity.</p></div>
        <div><p className="font-bold text-black text-[15px]">5. Contact</p><p className="text-[13px] text-slate-600 mt-1">For help, go to Profile - Help, or contact EvoOneGo support.</p></div>
      </div>
      <Link href="/signup" className="block bg-[#0a3d91] text-white text-center rounded-full py-3 font-bold text-[14px] mt-4">I Agree - Back to Sign Up</Link>
    </div>
  );
}
