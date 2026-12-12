// components/BalanceCard.tsx - BALANCE, puti, Green
export default function BalanceCard({
  balance,
  weekGain,
}: {
  balance: number;
  weekGain: number;
}) {
  return (
    <div className="bg-white text-black rounded-[20px] p-5">
      <p className="text-[11px] tracking-widest text-gray-500 bg-gray-100 inline-block px-2 py-1 rounded-full">
        BALANCE
      </p>
      <p className="text-[42px] font-bold leading-none mt-2">
        ₱{balance.toFixed(2)}
      </p>
      <p className="text-[#00B686] text-[15px] mt-2 font-medium">
        ↗ +₱{weekGain.toFixed(2)} this week
      </p>
    </div>
  );
}