"use client";
import React, { useState, useEffect } from "react";

interface AdModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReward: () => void;
}

export default function AdModal({ isOpen, onClose, onReward }: AdModalProps) {
  const [seconds, setSeconds] = useState(15);

  useEffect(() => {
    if (!isOpen) {
      setSeconds(15);
      return;
    }
    if (seconds > 0) {
      const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, seconds]);

  if (!isOpen) return null;

  const isDone = seconds === 0;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
      <div className="w-full max-w-sm rounded-2xl bg-[#1e1e24] border border-zinc-700 p-5 text-white shadow-2xl">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
            Sponsored Ad
          </span>
          {isDone ? (
            <button onClick={onClose} className="text-zinc-400 hover:text-white">
              ✕
            </button>
          ) : (
            <span className="text-xs text-zinc-400">Wait {seconds}s</span>
          )}
        </div>

        {/* Ad Banner Content */}
        <div className="rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-6 text-center my-3">
          <h3 className="text-lg font-bold mb-1">🚀 EvoAI Pro Sponsor</h3>
          <p className="text-xs text-white/90 mb-4">
            Support EvoAI by watching this short ad to unlock +5 Free Chats!
          </p>
          <div className="inline-block rounded-lg bg-black/30 px-3 py-1.5 text-xs font-mono">
            {isDone ? "✅ Reward Ready!" : `⏳ ${seconds} seconds remaining...`}
          </div>
        </div>

        <button
          disabled={!isDone}
          onClick={() => {
            onReward();
            onClose();
          }}
          className={`w-full py-3 rounded-xl font-semibold text-sm transition ${
            isDone
              ? "bg-emerald-500 hover:bg-emerald-600 text-white cursor-pointer"
              : "bg-zinc-700 text-zinc-400 cursor-not-allowed"
          }`}
        >
          {isDone ? "🎉 Claim +5 Free Chats" : `Please wait (${seconds}s)`}
        </button>
      </div>
    </div>
  );
}

