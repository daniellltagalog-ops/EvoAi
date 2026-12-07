"use client";

import React, { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";

interface Message {
  role: "user" | "assistant";
  content: string;
  imagePreview?: string;
}

export default function EvoAI() {
  const [userName, setUserName] = useState<string>("");
  const [nameInput, setNameInput] = useState<string>("");
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);

  const [chatCount, setChatCount] = useState<number>(0);
  const [isPro, setIsPro] = useState<boolean>(false);
  const [showPaywall, setShowPaywall] = useState<boolean>(false);
  const [gcashRef, setGcashRef] = useState<string>("");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const FREE_LIMIT = 10;

  useEffect(() => {
    const savedName = localStorage.getItem("evoai_user");
    const savedCount = localStorage.getItem("evoai_count");
    const savedPro = localStorage.getItem("evoai_pro");

    if (savedName) {
      setUserName(savedName);
      setIsLoggedIn(true);
    }
    if (savedCount) setChatCount(parseInt(savedCount, 10));
    if (savedPro === "true") setIsPro(true);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    localStorage.setItem("evoai_user", nameInput.trim());
    setUserName(nameInput.trim());
    setIsLoggedIn(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleWatchAd = () => {
    window.open("https://google.com", "_blank");
    const newCount = Math.max(0, chatCount - 5);
    setChatCount(newCount);
    localStorage.setItem("evoai_count", newCount.toString());
    setShowPaywall(false);
    alert("Salamat! Nakadawat ka og +5 libre nga chats.");
  };

  const handleVerifyGcash = () => {
    if (gcashRef.trim().length < 6) {
      alert("Palihug isulod ang sakto nga GCash Reference Number.");
      return;
    }
    setIsPro(true);
    localStorage.setItem("evoai_pro", "true");
    setShowPaywall(false);
    alert("Congratulations! Na-unlock na ang imong EvoAI PRO (Unlimited Chats).");
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if ((!input.trim() && !selectedFile) || isStreaming) return;

    if (!isPro && chatCount >= FREE_LIMIT) {
      setShowPaywall(true);
      return;
    }

    const userMessage: Message = {
      role: "user",
      content: input.trim(),
      imagePreview: previewUrl || undefined,
    };

    const updatedMessages = [...messages, userMessage];
    setMessages([...updatedMessages, { role: "assistant", content: "" }]);
    setInput("");
    setIsStreaming(true);

    const formData = new FormData();
    formData.append("message", userMessage.content);
    formData.append(
      "history",
      JSON.stringify(
        updatedMessages.map((m) => ({ role: m.role, content: m.content }))
      )
    );
    if (selectedFile) {
      formData.append("file", selectedFile);
    }

    setSelectedFile(null);
    setPreviewUrl(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        body: formData,
      });

      if (!res.body) throw new Error("Walay response stream.");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let aiText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        aiText += decoder.decode(value, { stream: true });

        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = { role: "assistant", content: aiText };
          return copy;
        });
      }

      if (!isPro) {
        const nextCount = chatCount + 1;
        setChatCount(nextCount);
        localStorage.setItem("evoai_count", nextCount.toString());
      }
    } catch (error) {
      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = {
          role: "assistant",
          content: "Pasensya, naay problema sa koneksyon. Palihug sulayi pag-usab.",
        };
        return copy;
      });
    } finally {
      setIsStreaming(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-4">
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl max-w-md w-full shadow-2xl">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-xl mb-4">
            E
          </div>
          <h1 className="text-2xl font-bold mb-2">Welcome sa EvoAI</h1>
          <p className="text-zinc-400 text-sm mb-6">
            Isulod ang imong pangalan aron makasugod sa pag-chat sa AI.
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="text"
              placeholder="Imong pangalan..."
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-blue-500"
              required
            />
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 font-semibold py-3 rounded-xl transition"
            >
              Sugdi Na
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <header className="border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-md sticky top-0 z-10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold">
            E
          </div>
          <span className="font-bold text-lg tracking-tight">EvoAI</span>
          {isPro && (
            <span className="text-xs bg-amber-500/20 text-amber-400 border border-amber-500/40 px-2 py-0.5 rounded-full font-semibold">
              PRO
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs">
          {!isPro ? (
            <button
              onClick={() => setShowPaywall(true)}
              className="bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 px-3 py-1.5 rounded-full font-medium"
            >
              Chats: {chatCount}/{FREE_LIMIT}
            </button>
          ) : (
            <span className="text-emerald-400 font-medium">Unlimited Chats</span>
          )}
          <button
            onClick={() => setMessages([])}
            className="text-zinc-400 hover:text-white px-2 py-1"
          >
            New Chat
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto p-4 overflow-y-auto space-y-6">
        {messages.length === 0 ? (
          <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 bg-blue-600/20 text-blue-400 rounded-2xl flex items-center justify-center text-3xl font-bold border border-blue-500/30">
              E
            </div>
            <h2 className="text-2xl font-bold">
              Kumusta, {userName}! Unsay atong tabangan karon?
            </h2>
            <p className="text-zinc-400 max-w-md text-sm">
              Pangutana og bisan unsa, pag-generate og code, o pag-upload og picture aron akong basahon ug ipasabot.
            </p>
            {!isPro && (
              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl max-w-sm w-full mt-4">
                <p className="text-xs text-zinc-400 mb-2">
                  Nahutdan og free chats? Pag-tan-aw og ad para sa libreng dugang!
                </p>
                <button
                  onClick={handleWatchAd}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2 rounded-lg transition"
                >
                  Watch ADS (+5 Free Chats)
                </button>
              </div>
            )}
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-zinc-900 border border-zinc-800 text-zinc-100"
                }`}
              >
                {msg.imagePreview && (
                  <img
                    src={msg.imagePreview}
                    alt="Uploaded"
                    className="max-h-60 rounded-lg mb-2 object-contain"
                  />
                )}
                {msg.role === "assistant" ? (
                  <div className="prose prose-invert prose-sm max-w-none leading-relaxed">
                    {msg.content ? (
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    ) : (
                      <span className="text-zinc-400 animate-pulse">
                        EvoAI is thinking...
                      </span>
                    )}
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
                )}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </main>

      {showPaywall && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">
                I-unlock ang EvoAI PRO
              </h3>
              <button
                onClick={() => setShowPaywall(false)}
                className="text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <p className="text-sm text-zinc-400">
              Nahurot na ang imong {FREE_LIMIT} ka free chats. Pagbayad og{" "}
              <strong className="text-white">₱50 via GCash</strong> para sa
              Unlimited Chats, o pag-tan-aw og ad.
            </p>

            <div className="bg-white p-3 rounded-xl flex flex-col items-center">
              <img
                src="/gcash-qr.png"
                alt="GCash QR Code"
                className="w-44 h-44 object-contain"
              />
              <span className="text-zinc-900 font-bold text-xs mt-1">
                Scan to Pay ₱50.00
              </span>
            </div>

            <div className="space-y-2">
              <input
                type="text"
                placeholder="Isulod ang GCash Reference No."
                value={gcashRef}
                onChange={(e) => setGcashRef(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-zinc-800 border border-zinc-700 text-sm focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={handleVerifyGcash}
                className="w-full bg-blue-600 hover:bg-blue-500 font-semibold py-2.5 rounded-lg text-sm transition"
              >
                Verify & Unlock PRO
              </button>
            </div>

            <div className="border-t border-zinc-800 pt-3 text-center">
              <button
                onClick={handleWatchAd}
                className="text-emerald-400 hover:underline text-xs font-medium"
              >
                O pag-tan-aw og Ad para sa +5 Free Chats
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t border-zinc-800 bg-zinc-950 p-4">
        <div className="max-w-3xl mx-auto">
          {previewUrl && (
            <div className="mb-2 relative inline-block">
              <img
                src={previewUrl}
                alt="Preview"
                className="h-16 rounded-lg border border-zinc-700"
              />
              <button
                onClick={() => {
                  setSelectedFile(null);
                  setPreviewUrl(null);
                }}
                className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
              >
                ✕
              </button>
            </div>
          )}

          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-2xl px-3 py-2 focus-within:border-blue-500"
          >
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-2 text-zinc-400 hover:text-white rounded-xl hover:bg-zinc-800 transition"
              title="Upload Image"
            >
              📷
            </button>

            <input
              type="text"
              placeholder="Pangutana sa EvoAI..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isStreaming}
              className="flex-1 bg-transparent text-sm focus:outline-none px-2"
            />

            <button
              type="submit"
              disabled={isStreaming || (!input.trim() && !selectedFile)}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white px-4 py-2 rounded-xl text-sm font-semibold transition"
            >
              Send
            </button>
          </form>
        </div>
      </footer>
    </div>
  );
}
