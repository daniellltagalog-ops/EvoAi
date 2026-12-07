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
  const [showMenu, setShowMenu] = useState<boolean>(false);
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
    setShowMenu(false);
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

  const handleVoiceInput = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Dili pa supported ang voice input sa imong browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };
    recognition.start();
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
      <div className="min-h-screen bg-[#131316] text-white flex items-center justify-center p-4 relative overflow-hidden">
        {/* Ambient Background Glow */}
        <div className="absolute w-72 h-72 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="bg-[#1c1d21]/90 backdrop-blur-xl border border-zinc-800 p-8 rounded-3xl max-w-md w-full shadow-2xl relative z-10">
          <div className="flex justify-center mb-4">
            <span className="text-4xl font-extrabold bg-gradient-to-tr from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(168,85,247,0.6)]">
              E
            </span>
          </div>
          <h1 className="text-2xl font-bold text-center mb-2">
            Welcome sa EvoAI
          </h1>
          <p className="text-zinc-400 text-sm text-center mb-6">
            Isulod ang imong pangalan aron makasugod sa pag-chat sa AI.
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="text"
              placeholder="Imong pangalan..."
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full px-4 py-3.5 rounded-2xl bg-[#26272c] border border-zinc-700/70 focus:outline-none focus:border-purple-500 text-sm"
              required
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 hover:opacity-90 font-semibold py-3.5 rounded-2xl transition shadow-lg shadow-purple-500/25"
            >
              Sugdi Na
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#131316] text-zinc-100 flex flex-col relative overflow-hidden">
      {/* Subtle Ambient Background Watermark Logo */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <div className="w-80 h-80 rounded-full bg-gradient-to-tr from-cyan-500/10 via-purple-600/10 to-pink-500/10 blur-3xl" />
        <span className="absolute text-[260px] font-black bg-gradient-to-b from-white/[0.03] to-transparent bg-clip-text text-transparent">
          E
        </span>
      </div>

      {/* Top Navigation Header */}
      <header className="sticky top-0 z-20 px-4 py-3.5 flex items-center justify-between bg-[#131316]/80 backdrop-blur-md">
        {/* Left: New Chat / Menu Icon */}
        <button
          onClick={() => setMessages([])}
          className="p-2 text-zinc-300 hover:text-white rounded-xl hover:bg-zinc-800/60 transition"
          title="New Chat"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h10M4 18h7m10-3l-2 2m0 0l-2-2m2 2v-4"
            />
          </svg>
        </button>

        {/* Center: Glowing Neon "E" Logo */}
        <div className="flex items-center gap-1.5">
          <span className="text-3xl font-black tracking-tight bg-gradient-to-tr from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(168,85,247,0.75)]">
            E
          </span>
          {isPro && (
            <span className="text-[10px] bg-purple-500/20 text-purple-300 border border-purple-500/40 px-1.5 py-0.5 rounded-full font-bold">
              PRO
            </span>
          )}
        </div>

        {/* Right: Dropdown Chevron for Credits & PRO */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 text-zinc-300 hover:text-white rounded-xl hover:bg-zinc-800/60 transition flex items-center gap-1"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-[#1e1f24] border border-zinc-800 rounded-2xl shadow-2xl p-3 space-y-2 z-30">
              <div className="px-2 py-1 border-b border-zinc-800">
                <p className="text-xs text-zinc-400">Hi, {userName}</p>
                <p className="text-sm font-semibold text-white">
                  {isPro
                    ? "EvoAI PRO (Unlimited)"
                    : `Free Chats: ${chatCount}/${FREE_LIMIT}`}
                </p>
              </div>
              {!isPro && (
                <>
                  <button
                    onClick={() => {
                      setShowMenu(false);
                      setShowPaywall(true);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-semibold rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-purple-300 hover:opacity-90"
                  >
                    ⚡ Upgrade to PRO (₱50)
                  </button>
                  <button
                    onClick={handleWatchAd}
                    className="w-full text-left px-3 py-2 text-xs text-emerald-400 hover:bg-zinc-800 rounded-xl"
                  >
                    🎬 Watch Ad (+5 Free Chats)
                  </button>
                </>
              )}
              <button
                onClick={() => {
                  setMessages([]);
                  setShowMenu(false);
                }}
                className="w-full text-left px-3 py-2 text-xs text-zinc-300 hover:bg-zinc-800 rounded-xl"
              >
                ✨ New Conversation
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Chat / Empty Hero Screen */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 overflow-y-auto relative z-10 flex flex-col">
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center pb-16">
            <h1 className="text-2xl sm:text-3xl font-semibold text-zinc-100 tracking-tight mb-8">
              What&apos;s on your mind?
            </h1>

            {/* Glowing Hexagon Core Logo */}
            <div className="relative flex items-center justify-center">
              <div className="absolute w-24 h-24 bg-gradient-to-tr from-cyan-500/30 via-purple-500/30 to-pink-500/30 rounded-full blur-xl animate-pulse" />
              <svg
                className="w-16 h-16 drop-shadow-[0_0_16px_rgba(168,85,247,0.8)]"
                viewBox="0 0 100 100"
                fill="none"
              >
                <defs>
                  <linearGradient
                    id="evoGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
                <polygon
                  points="50,6 88,28 88,72 50,94 12,72 12,28"
                  stroke="url(#evoGrad)"
                  strokeWidth="8"
                  strokeLinejoin="round"
                />
                <polygon
                  points="50,24 72,37 72,63 50,76 28,63 28,37"
                  stroke="url(#evoGrad)"
                  strokeWidth="5"
                  strokeLinejoin="round"
                  opacity="0.85"
                />
              </svg>
            </div>
          </div>
        ) : (
          <div className="py-4 space-y-5">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-3xl px-4 py-3 ${
                    msg.role === "user"
                      ? "bg-[#26272d] text-white border border-zinc-700/50"
                      : "bg-transparent text-zinc-100"
                  }`}
                >
                  {msg.imagePreview && (
                    <img
                      src={msg.imagePreview}
                      alt="Uploaded"
                      className="max-h-60 rounded-2xl mb-2 object-contain"
                    />
                  )}
                  {msg.role === "assistant" ? (
                    <div className="prose prose-invert prose-sm max-w-none leading-relaxed">
                      {msg.content ? (
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      ) : (
                        <span className="text-purple-400 animate-pulse text-sm">
                          EvoAI is thinking...
                        </span>
                      )}
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </main>

      {/* Paywall Modal */}
      {showPaywall && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#1c1d22] border border-zinc-800 rounded-3xl max-w-md w-full p-6 space-y-4">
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

            <div className="bg-white p-3 rounded-2xl flex flex-col items-center">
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#26272d] border border-zinc-700 text-sm focus:outline-none focus:border-purple-500"
              />
              <button
                onClick={handleVerifyGcash}
                className="w-full bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 font-semibold py-2.5 rounded-xl text-sm transition"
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

      {/* Sleek Bottom Rounded Input Box */}
      <footer className="p-3 sm:p-4 relative z-20">
        <div className="max-w-2xl mx-auto">
          {previewUrl && (
            <div className="mb-2 relative inline-block">
              <img
                src={previewUrl}
                alt="Preview"
                className="h-16 rounded-2xl border border-zinc-700"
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
            className="bg-[#1e1f24] border border-zinc-800/90 rounded-[28px] px-4 py-3 shadow-xl focus-within:border-zinc-700 transition"
          >
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
            />

            {/* Top Input Line */}
            <input
              type="text"
              placeholder="Ask anything"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isStreaming}
              className="w-full bg-transparent text-zinc-100 placeholder-zinc-400 text-base focus:outline-none mb-3"
            />

            {/* Bottom Action Icons Row */}
            <div className="flex items-center justify-between">
              {/* Left "+" Upload Button */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-9 h-9 rounded-full bg-[#2a2b32] hover:bg-zinc-700 text-zinc-200 flex items-center justify-center transition"
                title="Add file or image"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4v16m8-8H4"
                  />
                </svg>
              </button>

              {/* Right Mic, Camera Lens, & Up-Arrow Send Button */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleVoiceInput}
                  className="p-2 text-zinc-300 hover:text-white rounded-full hover:bg-zinc-800 transition"
                  title="Voice Input"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 10v2a7 7 0 01-14 0v-2M12 19v4m-4 0h8"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 text-zinc-300 hover:text-white rounded-full hover:bg-zinc-800 transition"
                  title="Scan or Upload Photo"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                    />
                    <circle cx="12" cy="13" r="3" />
                  </svg>
                </button>

                <button
                  type="submit"
                  disabled={isStreaming || (!input.trim() && !selectedFile)}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
                    input.trim() || selectedFile
                      ? "bg-white text-black hover:bg-zinc-200"
                      : "bg-[#2a2b32] text-zinc-500 cursor-not-allowed"
                  }`}
                  title="Send"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 10l7-7m0 0l7 7m-7-7v18"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </form>
        </div>
      </footer>
    </div>
  );
}

