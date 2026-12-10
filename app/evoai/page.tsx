"use client";
import { useState, useRef } from "react";
import Link from "next/link";

export default function EvoAI() {
  const [chats, setChats] = useState([{ id: 1, title: "Hii", messages: [{ role: "ai", text: "Hello! I'm EvoAI Agent. I know many commands. Type /help to see all commands.\n\nTry: Write a story, Make a logo, Translate to Bisaya, Math 25+25, Give me a joke, Business idea" }] }]);
  const [activeId, setActiveId] = useState(1);
  const [input, setInput] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const [showPlus, setShowPlus] = useState(false);
  const [isImageMode, setIsImageMode] = useState(false);
  const [agentThinking, setAgentThinking] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const activeChat = chats.find((c) => c.id === activeId) || chats[0];
  const hasChatted = activeChat.messages.length > 1;

  function newChat() {
    const id = Date.now();
    setChats((c) => [{ id, title: "New Chat", messages: [{ role: "ai", text: "Hello! I'm EvoAI Agent. Type /help to see all I can do." }] }, ...c]);
    setActiveId(id);
    setShowMenu(false);
  }

  function smartAnswer(q: string): string {
    if (isImageMode) return "IMAGE:" + q;
    const lower = q.toLowerCase().trim();
    if (lower === "/help" || lower.includes("help") || lower.includes("what can you do") || lower.includes("commands")) return "🤖 EVOAI COMMANDS:\n\n✨ /logo - Make a logo\n💼 /business - Business idea / plan\n💻 /code - Code a website/app\n✍️ /write - Write essay, story, poem, caption\n🌐 /translate - Translate Bisaya / Tagalog / English\n🔢 /math - Solve math, ex: 25+25\n😂 /joke - Tell a joke\n💡 /idea - Give business / content idea\n📋 /plan - Make a plan\n❤️ /advice - Love / life advice\n\nJust type anything, I will understand!";
    if (lower.includes("/logo") || lower.includes("logo")) return "AGENT - LOGO:\n\nFor: " + q + "\n\n1. Style: Modern, clean, bold\n2. Colors: Blue + Pink like EvoOneGo\n3. Icon: Lightning + Letter\n\nTap + then Generate Image, type your logo idea, and I will create it.\n\nWant another style? Type: Logo for milk tea shop";
    if (lower.includes("/business") || lower.includes("business") || lower.includes("negosyo")) return "AGENT - BUSINESS PLAN:\n\nIdea: " + q + "\n\n1. Target: Students & small shops\n2. Capital: Start ₱500 - ₱5,000\n3. Price: ₱99 - ₱299\n4. Marketing: TikTok, Facebook, Reels\n5. First Step: Make logo + post Day 1\n\nWant full plan? Type: Full business plan for milk tea";
    if (lower.includes("/code") || lower.includes("code") || lower.includes("website") || lower.includes("app")) return "AGENT - CODE:\n\nI can code for you!\n\nTell me what you want:\n- Website for shop\n- Portfolio\n- Login page\n- Game\n\nExample: Type 'Code a login page'\nThen I will give you the full code to paste.";
    if (lower.includes("/write") || lower.includes("write") || lower.includes("essay") || lower.includes("story") || lower.includes("poem") || lower.includes("caption")) return "AGENT - WRITING:\n\nI can write for you!\n\nFor: " + q + "\n\nHere is a sample:\n'EvoOneGo is not just an app, it is your all-in-one partner. With AI, Cloud, and Wallet in one place, your life becomes easier, faster, and smarter.'\n\nTell me: Essay? Story? Caption? Poem? I will write the full one.";
    if (lower.includes("/translate") || lower.includes("translate") || lower.includes("bisaya") || lower.includes("tagalog")) return "AGENT - TRANSLATE:\n\nI can translate Bisaya, Tagalog, English.\n\nExamples:\n- 'Translate I love you to Bisaya' = 'Gihigugma tika'\n- 'Translate Kumusta to English' = 'How are you?'\n\nType what you want to translate!";
    if (lower.includes("/math") || lower.includes("math") || lower.includes("+") || lower.includes("x") || lower.includes("=")) {
      try {
        const expr = q.replace(/[^0-9+\-*/(). ]/g, "");
        if (expr.trim()) return "AGENT - MATH:\n\n" + expr + " = " + eval(expr) + "\n\nWant another? Type: 100 x 5";
      } catch {}
      return "AGENT - MATH:\n\nType like this: 25+25, 100 x 5, 1000 / 4\nI will solve it for you.";
    }
    if (lower.includes("/joke") || lower.includes("joke") || lower.includes("katawa")) return "AGENT - JOKE:\n\nNgano man ang cellphone dili ma ulaw?\nKay naka airplane mode man! 😂\n\nWant another? Type /joke";
    if (lower.includes("/idea") || lower.includes("idea") || lower.includes("content")) return "AGENT - IDEAS:\n\n1. Vlog: A Day in My Life as Student\n2. TikTok: 3 Business Ideas under ₱1000\n3. Reels: EvoOneGo App Review\n4. Post: Before vs After using AI\n\nWant 10 more? Type: More content ideas";
    if (lower.includes("/plan") || lower.includes("plan") || lower.includes("schedule")) return "AGENT - PLAN:\n\nFor: " + q + "\n\nMorning: Plan + Focus\nAfternoon: Work / Study\nEvening: Create content + Rest\n\nTell me your goal and I will make a full daily plan.";
    if (lower.includes("/advice") || lower.includes("advice") || lower.includes("love") || lower.includes("sad") || lower.includes("kapoy")) return "AGENT - ADVICE:\n\nI hear you. Kapoy gyud usahay, pero padayon lang.\n\n1. Rest 10 mins, drink water\n2. Write 3 small goals for today\n3. Do 1 small win, then rest\n\nYou are doing better than you think. Want me to make a plan to feel better?";
    if (lower.includes("hi") || lower === "hello" || lower.includes("kumusta") || lower.includes("hey")) return "Hello! Kumusta ka? 😊\n\nI'm EvoAI Agent. I know many commands.\nType /help to see all.\n\nWhat do you want today? Logo? Business? Code? Write?";
    if (lower.includes("who are you") || lower.includes("kinsa ka") || lower.includes("sino ka")) return "I'm EvoAI Agent, your smart assistant inside EvoOneGo.\n\nI can:\n- Write, plan, code\n- Translate\n- Solve math\n- Generate image ideas\n- Give business ideas\n\nType /help to see all commands.";
    return "AGENT: I understand: " + q + "\n\nHere is my smart answer:\n\nI can help you with this. Tell me more detail so I can give you the best plan.\n\nOr type /help to see all commands I know:\n/logo, /business, /code, /write, /translate, /math, /joke, /idea, /plan, /advice";
  }

  function send(e: any, text?: string) {
    if (e) e.preventDefault();
    const q = text || input;
    if (!q.trim()) return;
    setInput("");
    setAgentThinking(true);
    setChats((prev) => prev.map((c) => c.id === activeId ? { ...c, title: c.title === "New Chat" ? q.slice(0, 20) : c.title, messages: [...c.messages, { role: "user", text: q }] } : c));
    setTimeout(() => {
      setChats((prev) => prev.map((c) => c.id === activeId ? { ...c, messages: [...c.messages, { role: "ai", text: smartAnswer(q) }] } : c));
      setAgentThinking(false);
    }, 700);
    setIsImageMode(false);
    setShowPlus(false);
  }

  return (
    <div className="min-h-screen bg-[#121212] text-white font-sans flex flex-col relative">
      <div className="flex items-center justify-between px-4 pt-4">
        <Link href="/" className="text-[28px]">←</Link>
        <button onClick={() => setShowMenu(!showMenu)} className="text-[24px]">☰↓</button>
        <p className="text-[36px] font-extrabold bg-gradient-to-r from-[#60A5FA] to-[#E879F9] bg-clip-text text-transparent">E</p>
        <button className="text-[22px]">⌄</button>
      </div>

      {showMenu && (
        <div className="absolute top-0 left-0 bottom-0 w-[85%] bg-[#1E1E1E] z-20 p-4 flex flex-col">
          <button onClick={newChat} className="bg-[#2A2A2A] rounded-[14px] py-3 text-center text-[16px]">+ New Chat</button>
          <div className="bg-gradient-to-r from-[#7C3AED] to-[#EC4899] rounded-[14px] p-3 mt-3"><p className="font-bold text-[14px]">✨ EvoAI Agent</p><p className="text-[12px] text-white/80">Knows all commands • Type /help</p></div>
          <div className="mt-4 space-y-2">{chats.map((c) => (<div key={c.id} onClick={() => { setActiveId(c.id); setShowMenu(false); }} className={c.id === activeId ? "bg-[#6B21A8] rounded-[14px] px-4 py-3" : "bg-[#2A2A2A] rounded-[14px] px-4 py-3"}><span className="text-[15px]">{c.title}</span></div>))}</div>
        </div>
      )}

      {!hasChatted ? (
        <div className="flex-1 flex flex-col items-center justify-center px-6 -mt-5">
          <p className="text-[30px] text-center leading-tight">What's on your mind?</p>
          <div className="mt-6 w-[130px] h-[130px] relative flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6] via-[#A855F7] to-[#EC4899] rounded-full blur-[30px] opacity-80" />
            <svg width="100" height="100" viewBox="0 0 100 100" fill="none" className="relative"><path d="M50 5 L90 28 L90 72 L50 95 L10 72 L10 28 Z" stroke="url(#g)" strokeWidth="9" /><path d="M50 22 L75 36 L75 64 L50 78 L25 64 L25 36 Z" stroke="url(#g)" strokeWidth="7" /><defs><linearGradient id="g" x1="0" y1="0" x2="100" y2="100"><stop stopColor="#60A5FA" /><stop offset="1" stopColor="#EC4899" /></linearGradient></defs></svg>
          </div>
          <p className="text-[13px] text-white/70 mt-4">✨ Type /help to see all commands</p>
          <div className="flex gap-2 mt-4 flex-wrap justify-center">
            <button onClick={() => send(null, "/help")} className="bg-gradient-to-r from-[#7C3AED] to-[#EC4899] rounded-full px-4 py-2 text-[12px] font-bold">🤖 /help - All Commands</button>
            <button onClick={() => send(null, "Make a logo")} className="bg-[#1E1E1E] border border-[#7C3AED] rounded-full px-4 py-2 text-[12px]">✨ Logo</button>
            <button onClick={() => send(null, "Translate I love you to Bisaya")} className="bg-[#1E1E1E] border border-[#EC4899] rounded-full px-4 py-2 text-[12px]">🌐 Translate</button>
            <button onClick={() => send(null, "25+25")} className="bg-[#1E1E1E] border border-[#60A5FA] rounded-full px-4 py-2 text-[12px]">🔢 Math</button>
          </div>
        </div>
      ) : (
        <div className="flex-1 px-4 py-4 space-y-3 overflow-y-auto pb-40">
          {activeChat.messages.map((msg: any, i: number) => (
            <div key={i} className={msg.role === "user" ? "flex justify-end" : "flex justify-start"}>
              {msg.text.startsWith("IMAGE:") ? (
                <div className="bg-[#2A2A2A] rounded-[18px] p-3 max-w-[85%]"><div className="w-full h-[180px] bg-gradient-to-br from-[#A78BFA] via-[#60A5FA] to-[#F472B6] rounded-[14px] flex items-center justify-center p-4"><p className="text-white font-bold text-center">{msg.text.replace("IMAGE:", "")}</p></div><p className="text-[12px] text-white/50 mt-2">Generated by EvoAI Agent</p></div>
              ) : (
                <div className={msg.role === "user" ? "bg-[#0a3d91] text-white rounded-[18px] px-4 py-3 max-w-[85%] text-[14px] whitespace-pre-line" : "bg-white text-black rounded-[18px] px-4 py-3 max-w-[85%] text-[14px] whitespace-pre-line"}>{msg.text}</div>
              )}
            </div>
          ))}
          {agentThinking && <div className="flex justify-start"><div className="bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white rounded-[18px] px-4 py-3 text-[14px] font-bold">✨ Agent is thinking...</div></div>}
        </div>
      )}

      {showPlus && (
        <div className="fixed bottom-[150px] left-4 right-4 bg-[#2A2A2A] rounded-[18px] p-3 space-y-2 z-10">
          <button onClick={() => { setIsImageMode(true); setShowPlus(false); }} className="w-full flex items-center gap-3 bg-[#3A3A3A] rounded-full px-4 py-3"><span>✨</span><span className="font-bold text-[14px]">Generate Image</span></button>
          <button onClick={() => fileRef.current?.click()} className="w-full flex items-center gap-3 bg-[#3A3A3A] rounded-full px-4 py-3"><span>🖼️</span><span className="font-bold text-[14px]">Upload Photo</span></button>
        </div>
      )}
      {isImageMode && <div className="fixed bottom-[150px] left-4 right-4 bg-[#0a3d91] text-white rounded-full py-2 text-center text-[12px] font-bold">✨ Image Generator ON</div>}

      <div className="fixed bottom-4 left-3 right-3 bg-[#1E1E1E] rounded-[22px] p-3">
        <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") send(e); }} placeholder={isImageMode ? "Describe your image..." : "Ask EvoAI anything... Type /help"} className="w-full bg-transparent outline-none text-white text-[16px] placeholder:text-white/50 px-2 py-1" />
        <div className="flex justify-between items-center mt-2 px-1">
          <button onClick={() => setShowPlus(!showPlus)} className="w-[38px] h-[38px] bg-white/10 rounded-full flex items-center justify-center text-white text-[22px]">+</button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" />
          <button onClick={send} className="bg-gradient-to-r from-[#7ED0C5] to-[#E87EA0] text-black font-bold px-5 py-2 rounded-full text-[14px]">Send</button>
        </div>
      </div>
    </div>
  );
}
