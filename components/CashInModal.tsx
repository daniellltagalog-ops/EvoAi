// components/CashInModal.tsx - Cash In, Fee 5%
"use client";
import { useState } from "react";

export default function CashInModal({
  onClose,
  onConfirm,
}: {
  onClose: () => void;
  onConfirm: (amount: number) => void;
}) {
  const [amount, setAmount] = useState("");
  const num = Number(amount) || 0;
  const fee = num * 0.05;
  const moSulod = num - fee;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-end justify-center z-50">
      <div className="bg-white text-black w-full rounded-t-[20px] p-5">
        <p className="font-bold text-[20px]">Cash In</p>
        <p className="text-sm text-gray-500">Fee 5% - 2 imoha, 3 green</p>
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          type="number"
          placeholder="₱0"
          className="w-full border rounded-xl p-3 mt-3 text-[20px]"
        />
        {num > 0 && (
          <p className="text-sm mt-2">
            Fee: ₱{fee.toFixed(2)} | Mo sulod: ₱{moSulod.toFixed(2)}
          </p>
        )}
        <button
          onClick={() => onConfirm(num)}
          className="w-full bg-[#00D68F] py-3 rounded-xl font-bold mt-3"
        >
          Confirm Cash In
        </button>
        <button onClick={onClose} className="w-full py-2 mt-2 text-gray-500">
          Cancel
        </button>
      </div>
    </div>
  );
}