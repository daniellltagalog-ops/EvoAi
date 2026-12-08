"use client";
import { useEffect } from "react";

export function useChatStorage<T>(
  storageKey: string,
  value: T,
  setValue: (val: T) => void
) {
  // 1. Kuhaon ang naka-save nga chat history inig abli sa app
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setValue(parsed as T);
        
        }
      }
    } catch (err) {
      console.error("Failed to load chat history:", err);
    }
  }, [storageKey]);

  // 2. I-save ang chat history matag higayon nga naay bag-ong message
  useEffect(() => {
    try {
      if (Array.isArray(value) && value.length > 0) {
        localStorage.setItem(storageKey, JSON.stringify(value));
      }
    } catch (err) {
      console.error("Failed to save chat history:", err);
    }
  }, [storageKey, value]);
}
