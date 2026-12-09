"use client";

import React, { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";

interface Message {
  role: "user" | "assistant";
  content: string;
  imagePreview?: string;
  generatedImage?: string;
}

interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  updatedAt: number;
}

const QUICK_PROMPTS = [
  { label: "✍️ Write an essay", prompt: "Help me write a short essay about " },
  { label: "🌍 Speak in any language", prompt: "Can you chat with me in " },
  { label: "🎨 Generate an image", prompt: "A futuristic cyberpunk city in Cebu at night, neon lights, 4k" },
  { label: "🧠 Brainstorm ideas", prompt: "Give me 5 creative ideas for " },
];

export default function EvoAI() {
  const [userName, setUserName] = useState<string>("");
  const [nameInput, setNameInput] = useState<string>("");
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [aiMode, setAiMode] = useState<"smart" | "friendly" | "tutor" | "image">("smart");

  const [input, setInput] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);

  const [showMenu, setShowMenu] = useState<boolean>(false);
  const [showSidebar, setShowSidebar] = useState<boolean>(false);
  const [showAbout, setShowAbout] = useState<boolean>(false);
  const [showPlusMenu, setShowPlusMenu] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const savedName = localStorage.getItem("evoai_user");
    const savedSessions = localStorage.getItem("evoai_sessions");

    if (savedName) {
      setUserName(savedName);
      setIsLoggedIn(true);
    }
    if (savedSessions) {
      try {
        setSessions(JSON.parse(savedSessions) as ChatSession[]);
      } catch {
        // ignore invalid storage
      }
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const saveSessionToStorage = (
    sessionId: string,
    updatedMessages: Message[]
  ) => {
    if (updatedMessages.length === 0) return;
    const firstUserMsg = updatedMessages.find((m) => m.role === "user");
    const title = firstUserMsg?.content
      ? firstUserMsg.content.slice(0, 32) +
        (firstUserMsg.content.length > 32 ? "..." : "")
      : "Image Chat";

    setSessions((prev) => {
      const existingIndex = prev.findIndex((s) => s.id === sessionId);
      const cleanMessages = updatedMessages.map((m) => ({
        role: m.role,
        content: m.content,
        generatedImage: m.generatedImage,
      }));
      let nextSessions: ChatSession[];
      if (existingIndex >= 0) {
        nextSessions = [...prev];
        nextSessions[existingIndex] = {
          ...nextSessions[existingIndex],
          title,
          messages: cleanMessages,
          updatedAt: Date.now(),
        };
      } else {
        nextSessions = [
          {
            id: sessionId,
            title,
            messages: cleanMessages,
            updatedAt: Date.now(),
          },
          ...prev,
        ];
      }
      localStorage.setItem("evoai_sessions", JSON.stringify(nextSessions));
      return nextSessions;
    });
  };

  const handleNewChat = () => {
    window.speechSynthesis?.cancel();
    setSpeakingKey(null);
    setMessages([]);
    setCurrentSessionId("");
    setShowSidebar(false);
    setShowMenu(false);
  };

  const handleLoadSession = (session: ChatSession) => {
    window.speechSynthesis?.cancel();
    setSpeakingKey(null);
    setCurrentSessionId(session.id);
    setMessages(session.messages);
    setShowSidebar(false);
  };

  const handleDeleteSession = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const filtered = sessions.filter((s) => s.id !== id);
    setSessions(filtered);
    localStorage.setItem("evoai_sessions", JSON.stringify(filtered));
    if (currentSessionId === id) {
      setMessages([]);
      setCurrentSessionId("");
    }
  };

  const handleClearAllHistory = () => {
    if (confirm("Delete all saved chat history?")) {
      setSessions([]);
      localStorage.removeItem("evoai_sessions");
      setMessages([]);
      setCurrentSessionId("");
      setShowMenu(false);
      setShowSidebar(false);
    }
  };

  const handleChangeName = () => {
    const updated = prompt("Enter your new name:", userName);
    if (updated && updated.trim()) {
      localStorage.setItem("evoai_user", updated.trim());
      setUserName(updated.trim());
    }
    setShowMenu(false);
  };

  const handleShareApp = async () => {
    setShowMenu(false);
    const shareUrl = window.location.origin;
    const shareData = {
      title: "EvoAI",
      text: "Try EvoAI — fast, smart, and free AI assistant!",
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // user cancelled share
      }
    } else {
      navigator.clipboard.writeText(shareUrl);
      alert("Link copied! You can now paste and share it: " + shareUrl);
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSpeak = (text: string, key: string) => {
    if (!("speechSynthesis" in window)) {
      alert("Voice playback is not supported in this browser.");
      return;
    }

    if (speakingKey === key) {
      window.speechSynthesis.cancel();
      setSpeakingKey(null);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[#*`_~]/g, "");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.onend = () => setSpeakingKey(null);
    utterance.onerror = () => setSpeakingKey(null);
    setSpeakingKey(key);
    window.speechSynthesis.speak(utterance);
  };

  const handleStopStreaming = () => {
    abortControllerRef.current?.abort();
    setIsStreaming(false);
  };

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
      if (aiMode === "image") setAiMode("smart");
    }
    setShowPlusMenu(false);
  };

  const clearAttachment = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (cameraInputRef.current) cameraInputRef.current.value = "";
  };

  const handleVoiceInput = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice input is not supported in this browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = navigator.language || "en-US";
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };
    recognition.start();
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if ((!input.trim() && !selectedFile) || isStreaming) return;

    setShowPlusMenu(false);

    const activeSessionId = currentSessionId || Date.now().toString();
    if (!currentSessionId) setCurrentSessionId(activeSessionId);

    const userMessage: Message = {
      role: "user",
      content: input.trim(),
      imagePreview: previewUrl || undefined,
    };

    const updatedMessages = [...messages, userMessage];
    setMessages([...updatedMessages, { role: "assistant", content: "" }]);
    setInput("");
    setIsStreaming(true);

    const fileToSend = selectedFile;
    clearAttachment();

    if (aiMode === "image") {
      const promptText = userMessage.content || "Digital art masterpiece";
      const seed = Math.floor(Math.random() * 1000000);
      const imageUrl = `https://pollinations.ai{encodeURIComponent(
        promptText
      )}?width=1024&height=1024&seed=${seed}&nologo=true`;

      const assistantMsg: Message = {
        role: "assistant",
        content: `Here is your generated image for: **"${promptText}"**`,
        generatedImage: imageUrl,
      };

      const finalMessages = [...updatedMessages, assistantMsg];
      setMessages(finalMessages);
      saveSessionToStorage(activeSessionId, finalMessages);
      setIsStreaming(false);
      return;
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    const formData = new FormData();
    formData.append("message", userMessage.content);
    formData.append("mode", aiMode);
    formData.append(
      "history",
      JSON.stringify(
        updatedMessages.map((m) => ({ role: m.role, content: m.content }))
      )
    );
    if (fileToSend) {
      formData.append("file", fileToSend);
    }

    try {
      const res = await fetch("/api/chat", {
     
        method: "POST",
        body: formData,
        signal: controller.signal,
      });

      if (!res.body) throw new Error("No response stream.");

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

      const finalMessages: Message[] = [
        ...updatedMessages,
        { role: "assistant", content: aiText },
      ];
      saveSessionToStorage(activeSessionId, finalMessages);
    } catch (err: any) {
      if (err?.name !== "AbortError") {
        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = {
            role: "assistant",
            content: "Sorry, there was a connection issue. Please try again.",
          };
          return copy;
        });
      }
    } finally {
      setIsStreaming(false);
      abortControllerRef.current = null;
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-dvh bg-[#131316] text-white flex items-center justify-center p-4 relative">
        <div className="absolute w-72 h-72 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="bg-[#1c1d21]/90 backdrop-blur-xl border border-zinc-800 p-8 rounded-3xl max-w-md w-full shadow-2xl relative z-10">
          <div className="flex justify-center mb-4">
            <span className="text-4xl font-extrabold bg-gradient-to-tr from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(168,85,247,0.6)]">
              E
            </span>
          </div>
          <h1 className="text-2xl font-bold text-center mb-2">
            Welcome to EvoAI
          </h1>
          <p className="text-zinc-400 text-sm text-center mb-6">
            Enter your name to start chatting with EvoAI in any language.
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="text"
              placeholder="Your name..."
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full px-4 py-3.5 rounded-2xl bg-[#26272c] border border-zinc-700/70 focus:outline-none focus:border-purple-500 text-sm"
              required
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 hover:opacity-90 font-semibold py-3.5 rounded-2xl transition shadow-lg shadow-purple-500/25"
            >
              Get Started
            </button>
          </form>
        </div>
      </div>
    );
  }


  return (
    <div
      className="flex flex-col h-[100dvh] bg-[#131316] text-zinc-100"
      onClick={() => {
        if (showPlusMenu) setShowPlusMenu(false);
        if (showMenu) setShowMenu(false);
      }}
    >
      {showAbout && (
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          onClick={() => setShowAbout(false)}
        >
          <div
            className="bg-[#1c1d21] border border-zinc-800 rounded-3xl p-6 max-w-sm w-full shadow-2xl space-y-3 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-4xl font-black bg-gradient-to-tr from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              EvoAI
            </span>
            <p className="text-xs text-zinc-400">
              Fast, intelligent, multilingual AI assistant with free image generation and voice replies.
            </p>
            <div className="bg-[#25262c] rounded-2xl p-3 text-xs text-zinc-300">
              Created by <span className="font-semibold text-purple-300">Daniel Tagalog</span>
            </div>
            <button
              onClick={() => setShowAbout(false)}
              className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {showSidebar && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-40 flex"
          onClick={() => setShowSidebar(false)}
        >
          <div
            className="w-72 bg-[#18191e] border-r border-zinc-800 h-full flex flex-col p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-bold text-base bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                EvoAI History
              </span>
              <button
                onClick={() => setShowSidebar(false)}
                className="text-zinc-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <button
              onClick={handleNewChat}
              className="w-full mb-4 py-2.5 px-3 rounded-xl bg-[#26272d] hover:bg-zinc-700 text-sm font-medium flex items-center justify-center gap-2 border border-zinc-700/60 transition"
            >
              <span>+</span> New Chat
            </button>

            <div className="flex-1 overflow-y-auto space-y-1.5">
              {sessions.length === 0 ? (
                <p className="text-xs text-zinc-500 text-center mt-8">
                  No saved chats yet.
                </p>
              ) : (
                sessions.map((s) => (
                  <div
                    key={s.id}
                    onClick={() => handleLoadSession(s)}
                    className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-xs cursor-pointer transition ${
                      currentSessionId === s.id
                        ? "bg-purple-600/20 text-purple-200 border border-purple-500/30"
                        : "text-zinc-300 hover:bg-zinc-800/70"
                    }`}
                  >
                    <span className="truncate pr-2">{s.title}</span>
                    <button
                      onClick={(e) => handleDeleteSession(e, s.id)}
                      className="text-zinc-500 hover:text-red-400 px-1"
                      title="Delete chat"
                    >
                      🗑
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-zinc-800 pt-3 mt-2 flex items-center justify-between text-xs text-zinc-400">
              <span>User: {userName}</span>
              {sessions.length > 0 && (
                <button
                  onClick={handleClearAllHistory}
                  className="text-red-400 hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <header className="shrink-0 z-20 px-4 py-3 flex items-center justify-between bg-[#131316]/85 backdrop-blur-md">
        <button
          onClick={() => setShowSidebar(true)}
          className="p-2 text-zinc-300 hover:text-white rounded-xl hover:bg-zinc-800/60 transition"
          title="Chat History"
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

        <div className="flex items-center gap-1.5">
          <span className="text-3xl font-black tracking-tight bg-gradient-to-tr from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(168,85,247,0.75)]">
            E
          </span>
        </div>

        <div className="relative" onClick={(e) => e.stopPropagation()}>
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
            <div className="absolute right-0 mt-2 w-56 bg-[#1e1f24] border border-zinc-800 rounded-2xl shadow-2xl p-2 space-y-1 z-30">
              <div className="px-3 py-2 border-b border-zinc-800 mb-1">
                <p className="text-xs text-zinc-400">Signed in as</p>
                <p className="text-sm font-semibold text-white truncate">
                  {userName}
                </p>
              </div>
              <button
                onClick={handleNewChat}
                className="w-full text-left px-3 py-2 text-xs text-zinc-200 hover:bg-zinc-800 rounded-xl transition"
              >
                ✨ New Conversation
              </button>
              <button
                onClick={handleShareApp}
                className="w-full text-left px-3 py-2 text-xs text-cyan-300 hover:bg-zinc-800 rounded-xl transition font-medium"
              >
                📤 Share EvoAI Link
              </button>
              <button
                onClick={handleChangeName}
                className="w-full text-left px-3 py-2 text-xs text-zinc-200 hover:bg-zinc-800 rounded-xl transition"
              >
                ✏️ Edit Your Name
              </button>
              <button
                onClick={handleClearAllHistory}
                className="w-full text-left px-3 py-2 text-xs text-red-400 hover:bg-zinc-800 rounded-xl transition"
              >
                🗑️ Clear Chat History
              </button>
              <button
                onClick={() => {
                  setShowMenu(false);
                  setShowAbout(true);
                }}
                className="w-full text-left px-3 py-2 text-xs text-zinc-400 hover:bg-zinc-800 rounded-xl transition"
              >
                ℹ️ About EvoAI
              </button>
            </div>
          )}
        </div>
      </header>       <div className="shrink-0 flex justify-center flex-wrap gap-1.5 px-4 pb-2 relative z-10">
        {(
          [
            { id: "smart", label: "✨ Smart" },
            { id: "friendly", label: "😎 Friendly" },
            { id: "tutor", label: "📚 Tutor" },
            { id: "image", label: "🎨 Image" },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            onClick={() => setAiMode(m.id)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition ${
              aiMode === m.id
                ? "bg-purple-600/30 text-purple-200 border border-purple-500/50"
                : "bg-[#1e1f24] text-zinc-400 border border-zinc-800 hover:text-zinc-200"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <main className="flex-1 min-h-0 max-w-2xl w-full mx-auto px-4 pb-28 overflow-y-auto overscroll-y-contain relative z-10 flex flex-col">
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center pb-4">
            <h1 className="text-2xl sm:text-3xl font-semibold text-zinc-100 tracking-tight mb-6">
              {aiMode === "image"
                ? "Describe the image to create"
                : "What's on your mind?"}
            </h1>

            <div className="relative flex items-center justify-center">
              <div className="absolute w-24 h-24 bg-gradient-to-tr from-cyan-500/30 via-purple-500/30 to-pink-500/30 rounded-full blur-xl animate-pulse" />
              <svg
                className="w-16 h-16 drop-shadow-[0_0_16px_rgba(168,85,247,0.8)]"
                viewBox="0 0 100 100"
                fill="none"
              >
                <defs>
                  <linearGradient id="evoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>                 <polygon
                  points="50,12 84,31 84,69 50,88 16,69 16,31"
                  stroke="url(#evoGrad)"
                  strokeWidth="6"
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
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#26272d] text-zinc-100"
                      : "bg-transparent text-zinc-200"
                  }`}
                >
                  {msg.imagePreview && (
                    <img
                      src={msg.imagePreview}
                      alt="Uploaded"
                      className="max-h-60 rounded-xl mb-2"
                    />
                  )}

                  {msg.role === "assistant" ? (
                    <div className="prose prose-invert prose-sm max-w-none">
                      {msg.content || msg.generatedImage ? (
                        <>
                          {msg.content && (
                            <ReactMarkdown>{msg.content}</ReactMarkdown>
                          )}
                          {msg.generatedImage && (
                            <div className="mt-3 space-y-2">
                              <img
                                src={msg.generatedImage}
                                alt="AI Generated"
                                className="w-full max-w-sm rounded-2xl border border-zinc-700 shadow-lg"
                              />
                              <a
                                href={msg.generatedImage}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block text-xs text-cyan-400 hover:underline"
                              >
                                ⬇️ Open / Save Full Image
                              </a>
                            </div>
                          )}
                          {!isStreaming && msg.content && (
                            <div className="mt-2 flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => handleCopy(msg.content, `msg-${idx}`)}
                                className="text-xs text-zinc-500 hover:text-zinc-300 transition"
                              >
                                {copiedKey === `msg-${idx}` ? "✓ Copied" : "📋 Copy"}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSpeak(msg.content, `msg-${idx}`)}
                                className="text-xs text-zinc-500 hover:text-cyan-300 transition"
                              >
                                {speakingKey === `msg-${idx}` ? "⏹ Stop" : "🔊 Listen"}
                              </button>
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="flex items-center gap-1.5 text-zinc-400 text-xs py-1">
                          <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" />
                          <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.15s]" />
                          <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce [animation-delay:0.3s]" />
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} className="h-4" />
          </div>
        )}
      </main> <footer className="shrink-0 max-w-2xl w-full mx-auto px-4 pb-4 pt-2 bg-[#131316] relative z-20">
        {previewUrl && (
          <div className="mb-2 inline-flex items-center gap-2 bg-[#1e1f24] border border-zinc-700 rounded-2xl p-2">
            <img
              src={previewUrl}
              alt="Preview"
              className="w-12 h-12 object-cover rounded-xl"
            />
            <button
              type="button"
              onClick={clearAttachment}
              className="text-xs text-zinc-400 hover:text-red-400 px-1.5"
            >
              ✕
            </button>
          </div>
        )}

        <form
          onSubmit={(e) => {
            handleSend(e);
            const textarea = e.currentTarget.querySelector("textarea");
            if (textarea) textarea.style.height = "auto";
          }}
          className="relative bg-[#1c1d21] border border-zinc-800 focus-within:border-purple-500/60 rounded-3xl px-4 pt-3.5 pb-2.5 shadow-xl flex flex-col gap-2.5"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileChange}
            className="hidden"
          />

          <textarea
            rows={1}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
                e.currentTarget.style.height = "auto";
              }
            }}
            placeholder={
              aiMode === "image"
                ? "Describe the image you want to create..."
                : "Ask EvoAI anything..."
            }
            className="w-full bg-transparent text-base text-zinc-100 placeholder-zinc-500 focus:outline-none resize-none max-h-[120px] leading-snug"
          />

          <div className="flex items-center justify-between pt-0.5">
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setShowPlusMenu(!showPlusMenu)}
                className="w-9 h-9 rounded-full hover:bg-zinc-800 text-zinc-300 flex items-center justify-center transition text-2xl font-light"
                title="More options"
              >
                +
              </button>

              {showPlusMenu && (
                <div className="absolute bottom-12 left-0 w-64 bg-[#1e1f24] border border-zinc-800 rounded-2xl shadow-2xl p-2 space-y-1 z-30">
                  <p className="px-3 pt-1 pb-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                    Tools & Media
                  </p>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full text-left px-3 py-2 text-xs text-zinc-200 hover:bg-zinc-800 rounded-xl transition flex items-center gap-2"
                  >
                    <span>🖼️</span> Upload Image
                  </button>
                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    className="w-full text-left px-3 py-2 text-xs text-zinc-200 hover:bg-zinc-800 rounded-xl transition flex items-center gap-2"
                  >
                    <span>📷</span> Take Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAiMode(aiMode === "image" ? "smart" : "image");
                      setShowPlusMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-purple-300 hover:bg-zinc-800 rounded-xl transition flex items-center gap-2"
                  >
                    <span>🎨</span> {aiMode === "image" ? "Switch to Chat" : "Generate Image"}
                  </button>

                  <div className="border-t border-zinc-800 my-1 pt-1">
                    <p className="px-3 pt-1 pb-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      Quick Prompts
                    </p>
                    {QUICK_PROMPTS.map((item, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          if (item.label.includes("image")) {
                            setAiMode("image");
                          } else if (aiMode === "image") {
                            setAiMode("smart");
                          }
                          setInput(item.prompt);
                          setShowPlusMenu(false);
                        }}
                        className="w-full text-left px-3 py-2 text-xs text-zinc-300 hover:bg-zinc-800 rounded-xl transition truncate"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleVoiceInput}
                className="w-9 h-9 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 flex items-center justify-center transition"
                title="Voice input"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="w-9 h-9 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 flex items-center justify-center transition"
                title="Camera"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                </svg>
              </button>

              {isStreaming ? (
                <button
                  type="button"
                  onClick={handleStopStreaming}
                  className="w-10 h-10 shrink-0 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500/30 flex items-center justify-center transition"
                  title="Stop generating"
                >
                  ⏹
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim() && !selectedFile}
                  className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-tr from-cyan-500 via-purple-600 to-pink-500 disabled:opacity-40 text-white flex items-center justify-center transition shadow-md"
                  title="Send"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </form>
      </footer>
    </div>
  );
                    }
              
