"use client";
import React, { useState } from "react";

interface ProModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlockSuccess: () => void;
  onOpenAd: () => void;
  qrImageUrl?: string;
}

export default function ProModal({
  isOpen,
  onClose,
  onUnlockSuccess,
  onOpenAd,
  qrImageUrl = "/gcash-qr.png",
}: ProModalProps) {
  const [refNumber, setRefNumber] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [imgError, setImgError] = useState(false);

  if (!isOpen) return null;

  const handleVerify = () => {
    const cleaned = refNumber.trim();
    // GCash Reference No. kasagaran 13 digits
    if (cleaned.length < 9) {
      setErrorMsg("Palihug isulod ang saktong GCash Reference No. (9-13 digits).");
      return;
    }

    // I-save ang PRO status ug reference number sa browser
    localStorage.setItem("evoai_is_pro", "true");
    localStorage.setItem("evoai_gcash_ref", cleaned);
    setErrorMsg("");
    onUnlockSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
      <div className="w-full max-w-sm rounded-2xl bg-[#18181b] border border-zinc-800 p-5 text-white shadow-2xl">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-bold">Unlock EvoAI PRO ⚡</h2>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white text-lg px-2"
          >
            ✕
          </button>
        </div>

        <p className="text-xs text-zinc-400 mb-4 leading-relaxed">
          Pay <span className="text-white font-semibold">₱50</span> via GCash for{" "}
          <span className="text-purple-400 font-semibold">Unlimited Chats</span>, or watch an ad for bonus credits.
        </p>

        {/* GCash QR Code Box */}
        <div className="rounded-xl bg-white p-4 text-center mb-4">
          {!imgError ? (
            <img
              src={qrImageUrl}
              alt="GCash QR Code"
              onError={() => setImgError(true)}
              className="mx-auto h-44 w-44 object-contain"
            />
          ) : (
            <div className="py-8 text-zinc-800">
              <p className="font-bold text-base text-blue-600">GCash Payment</p>
              <p className="text-xs text-zinc-500 mt-1">
                I-upload ang imong QR image sa <code>public/gcash-qr.png</code>
              </p>
            </div>
          )}
          <p className="text-xs font-bold text-zinc-900 mt-2">
            Scan to Pay ₱50.00
          </p>
        </div>

        <input
          type="text"
          value={refNumber}
          onChange={(e) => setRefNumber(e.target.value)}
          placeholder="Enter GCash Reference No."
          className="w-full rounded-xl bg-zinc-800/90 border border-zinc-700 px-3.5 py-2.5 text-sm text-white placeholder-zinc-400 focus:outline-none focus:border-purple-500 mb-2"
        />

        {errorMsg && (
          <p className="text-xs text-red-400 mb-2">{errorMsg}</p>
        )}

        <button
          onClick={handleVerify}
          className="w-full py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 hover:opacity-95 transition mb-2"
        >
          Verify & Unlock PRO
        </button>

        <div className="space-y-3">
  <button onClick={() => { onClose(); onOpenAd(); }} className="w-full bg-zinc-800 p-3 rounded-xl text-sm text-white">
    🎬 Watch Ad (+5 Free Chats)
  </button>

  <div className="bg-white p-3 rounded-xl text-center">
    <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=GCash-Andrei-50" className="mx-auto w-40 h-40" />
    <p className="text-black text-xs mt-2 font-bold">Scan to Pay ₱50.00</p>
  </div>
</div>
      </div>
    </div>
  );
}
