// components/GroceryCard.tsx - SIMPLE ra, Buy nalang, WALAY BuyButton
export default function GroceryCard({
  name,
  price,
  emoji,
  onBuy,
}: {
  name: string;
  price: number;
  emoji: string;
  onBuy: () => void;
}) {
  return (
    <div className="bg-white rounded-[18px] p-4 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <span className="text-[32px]">{emoji}</span>
        <div>
          <p className="font-bold">{name}</p>
          <p className="text-[#00B686] font-bold">₱{price}.00</p>
        </div>
      </div>
      <button
        onClick={onBuy}
        className="bg-[#00D68F] px-5 py-2 rounded-full font-bold"
      >
        Buy
      </button>
    </div>
  );
}