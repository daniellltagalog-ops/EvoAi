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


