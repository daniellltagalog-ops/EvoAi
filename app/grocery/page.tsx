// app/grocery/page.tsx - Grocery, BAG-O
"use client";
import { useState } from "react";

const items = [
  { name: "Rice 1kg", price: 55, emoji: "🍚" },
  { name: "Egg 1 tray", price: 180, emoji: "🥚" },
  { name: "Milk", price: 95, emoji: "🥛" },
  { name: "Bread", price: 45, emoji: "🍞" },
  { name: "Coffee", price: 120, emoji: "☕" },
];

export default function GroceryPage() {
  const [search, setSearch] = useState("");
  const [balance, setBalance] = useState(0); // sugod 0, same sa Wallet

  const filtered = items.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  function buy(item: any) {
    // Kung kulang balance, dili ka palit
    if (balance < item.price) {
      alert("Kulang balance. Mag Cash In sa ka sa Wallet.");
      return;
    }
    setBalance(balance - item.price);
    alert(`Napalit na: ${item.name} - ₱${item.price}`);
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] text-black p-4">
      <h1 className="text-[28px] font-bold">Grocery</h1>
      <p className="text-sm text-gray-500">Balance: ₱{balance.toFixed(2)}</p>

      {/* SearchBar */}
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search grocery..."
        className="w-full bg-white rounded-full px-4 py-3 mt-4 border"
      />

      {/* Grocery List */}
      <div className="flex flex-col gap-3 mt-4">
        {filtered.map((item) => (
          <div
            key={item.name}
            className="bg-white rounded-[18px] p-4 flex justify-between items-center"
          >
            <div className="flex items-center gap-3">
              <span className="text-[32px]">{item.emoji}</span>
              <div>
                <p className="font-bold">{item.name}</p>
                <p className="text-[#00B686] font-bold">₱{item.price}.00</p>
              </div>
            </div>
            <button
              onClick={() => buy(item)}
              className="bg-[#00D68F] px-5 py-2 rounded-full font-bold"
            >
              Buy
            </button>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-500 mt-6">Wala nakit-an.</p>
      )}
    </div>
  );
}