"use client";

import React, { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";

interface Message {
  role: "user" | "assistant";
  content: string;
  imagePreview?: string;
}

interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  updatedAt: number;
}

const QUICK_PROMPTS = [
  { label: "✍️ Write an essay", prompt: "Help me write a short essay about " },
  { label: "💻 Fix my code", prompt: "Please check and fix this code:\n" },
  { label: "🇵🇭 Translate to Bisaya", prompt: "Translate this to natural Bisaya: " },
  { label: "🧠 Summarize text", prompt: "Summarize this into key bullet points:\n" },
];

export default function EvoAI() {
  const [userName, setUserName] = useState<string>("");
  const [nameInput, setNameInput] = useState<string>("");
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [aiMode, setAiMode] = useState<"smart" | "friendly" | "tutor">("smart");

  const [input, setInput] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [showMenu, setShowMenu] = useState<boolean>(false);
  const [showSidebar, setShowSidebar] = useState<boolean>(false);
  const [showAbout, setShowAbout] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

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
    setMessages([]);
    setCurrentSessionId("");
    setShowSidebar(false);
    setShowMenu(false);
  };

  const handleLoadSession = (session: ChatSession) => {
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

    const formData = new FormData();
    formData.append("message", userMessage.content);
    formData.append("mode", aiMode);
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
    } catch {
      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = {
          role: "assistant",
          content: "Sorry, there was a connection issue. Please try again.",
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
    <div className="min-h-screen bg-[#131316] text-zinc-100 flex flex-col relative overflow-hidden">
      {/* Subtle Ambient Background Watermark Logo */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <div className="w-80 h-80 rounded-full bg-gradient-to-tr from-cyan-500/10 via-purple-600/10 to-pink-500/10 blur-3xl" />
        <span className="absolute text-[260px] font-black bg-gradient-to-b from-white/[0.03] to-transparent bg-clip-text text-transparent">
          E
        </span>
      </div>

      {/* About EvoAI Modal */}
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
              Fast, intelligent, multilingual AI assistant built for everyday answers, coding, and creativity.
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

      {/* Slide-out Chat History Sidebar */}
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

      {/* Top Navigation Header */}
      <header className="sticky top-0 z-20 px-4 py-3 flex items-center justify-between bg-[#131316]/85 backdrop-blur-md">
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

        {/* Center: Glowing Neon "E" Logo */}
        <div className="flex items-center gap-1.5">
          <span className="text-3xl font-black tracking-tight bg-gradient-to-tr from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(168,85,247,0.75)]">
            E
          </span>
        </div>

        {/* Right: Dropdown Menu */}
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
      </header>

      {/* AI Personality Mode Pills */}
      <div className="flex justify-center gap-2 px-4 pb-2 relative z-10">
        {(
          [
            { id: "smart", label: "✨ Smart" },
            { id: "friendly", label: "😎 Friendly" },
            { id: "tutor", label: "📚 Tutor" },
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

      {/* Main Chat / Empty Hero Screen */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 overflow-y-auto relative z-10 flex flex-col">
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center pb-8">
            <h1 className="text-2xl sm:text-3xl font-semibold text-zinc-100 tracking-tight mb-6">
              What&apos;s on your mind?
            </h1>

            <div className="relative flex items-center justify-center mb-8">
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

            {/* Quick Prompt Suggestions */}
            <div className="grid grid-cols-2 gap-2 w-full max-w-md">
              {QUICK_PROMPTS.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setInput(item.prompt)}
                  className="text-left px-3.5 py-2.5 rounded-2xl bg-[#1e1f24]/90 hover:bg-[#26272d] border border-zinc-800/90 text-xs text-zinc-300 transition"
                >
                  {item.label}
                </button>
              ))}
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
                  className={`max-w-[90%] rounded-3xl px-4 py-3 ${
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
                        <>
                          <ReactMarkdown
                            components={{
                              code({ className, children, ...props }) {
                                const codeString = String(children).replace(
                                  /\n$/,
                                  ""
                                );
                                const isBlock = Boolean(className);
                                const copyId = `${idx}-${codeString.slice(0, 10)}`;

                                if (!isBlock) {
                                  return (
                                    <code
                                      className="bg-zinc-800 px-1.5 py-0.5 rounded text-pink-300 text-xs"
                                      {...props}
                                    >
                                      {children}
                                    </code>
                                  );
                                }

                                return (
                                  <div className="relative my-2 rounded-xl overflow-hidden bg-[#1a1b20] border border-zinc-800">
                                    <div className="flex justify-between items-center px-3 py-1.5 bg-zinc-900 text-xs text-zinc-400">
                                      <span>
                                        {className?.replace("language-", "") ||
                                          "code"}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleCopy(codeString, copyId)
                                        }
                                        className="hover:text-white transition"
                                      >
                                        {copiedKey === copyId
                                          ? "Copied!"
                                          : "Copy"}
                                      </button>
                                    </div>
                                    <pre className="p-3 overflow-x-auto text-xs">
                                      <code className={className} {...props}>
                                        {children}
                                      </code>
                                    </pre>
                                  </div>
                                );
                              },
                            }}
                          >
                            {msg.content}
                          </ReactMarkdown>

                          {!isStreaming && (
                            <div className="mt-2 flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopy(msg.content, `msg-${idx}`)
                                }
                                className="text-[11px] text-zinc-500 hover:text-zinc-300 transition"
                              >
                                {copiedKey === `msg-${idx}`
                                  ? "✓ Copied"
                                  : "📋 Copy reply"}
                              </button>
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="flex items-center gap-2 text-xs text-zinc-400 py-1">
                          <span className="flex gap-1">
                            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                            <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                            <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce" />
                          </span>
                          <span>EvoAI is thinking...</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </main>

      {/* Bottom Input Bar */}
      <footer className="sticky bottom-0 z-20 p-3 bg-[#131316]/90 backdrop-blur-md">
        <form
          onSubmit={handleSend}
          className="max-w-2xl mx-auto bg-[#1e1f24] border border-zinc-800 rounded-[28px] px-4 py-3 flex flex-col gap-3 shadow-xl"
        >
          {previewUrl && (
            <div className="relative inline-block w-fit">
              <img
                src={previewUrl}
                alt="Preview"
                className="h-16 rounded-xl object-cover border border-zinc-700"
              />
              <button
                type="button"
                onClick={() => {
                  setSelectedFile(null);
                  setPreviewUrl(null);
                }}
                className="absolute -top-2 -right-2 bg-zinc-900 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center border border-zinc-700"
              >
                ✕
              </button>
            </div>
          )}

          {/* Top Row: Text Input */}
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask EvoAI..."
            className="w-full bg-transparent text-base text-white placeholder-zinc-500 focus:outline-none resize-none max-h-32"
          />

          {/* Bottom Row: (+) on Left, Mic + Camera + White Up-Arrow on Right */}
          <div className="flex items-center justify-between">
            <div>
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
                className="w-10 h-10 rounded-full bg-[#2a2b32] hover:bg-zinc-700 text-zinc-200 flex items-center justify-center transition"
                title="Attach Image"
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
            </div>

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

              <input
                type="file"
                accept="image/*"
                capture="environment"
                ref={cameraInputRef}
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="p-2 text-zinc-300 hover:text-white rounded-full hover:bg-zinc-800 transition"
                title="Take Photo"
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
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </button>

              <button
                type="submit"
                disabled={(!input.trim() && !selectedFile) || isStreaming}
                className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center disabled:opacity-40 hover:bg-zinc-200 transition shadow-md"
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
                    d="M12 19V5m0 0l-6 6m6-6l6 6"
                  />
                </svg>
              </button>
            </div>
          </div>
        </form>
      </footer>
    </div>
  );
}



