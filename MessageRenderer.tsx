"use client";
import React, { useState } from "react";

interface MessageRendererProps {
  content: string;
  isAi: boolean;
  onQuizRequest?: (topicText: string) => void;
}

export default function MessageRenderer({
  content,
  isAi,
  onQuizRequest,
}: MessageRendererProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Kung message gikan sa user, ipapakita lang diretso
  if (!isAi) {
    return <p className="whitespace-pre-wrap leading-relaxed">{content}</p>;
  }

  // I-split ang text kung naay ```code blocks```
  const parts = content.split(/(```[\s\(\S\)]*?```)/g);

  const handleCopyCode = (codeText: string, index: number) => {
    navigator.clipboard.writeText(codeText);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-3">
      {parts.map((part, idx) => {
        if (part.startsWith("```") && part.endsWith("```")) {
          // Kuhaon ang language name (ex: tsx, html, python) ug ang code
          const lines = part.slice(3, -3).split("\n");
          const language = lines[0].trim() || "code";
          const codeBody = lines.slice(1).join("\n").trim();

          return (
            <div
              key={idx}
              className="rounded-xl overflow-hidden border border-zinc-700/80 bg-[#0d0d10] my-2 shadow-md"
            >
              {/* Header sa Code Box */}
              <div className="flex items-center justify-between bg-zinc-800/80 px-3 py-1.5 text-xs text-zinc-300">
                <span className="font-mono uppercase text-purple-400 font-semibold">
                  {language}
                </span>
                <button
                  onClick={() => handleCopyCode(codeBody, idx)}
                  className="flex items-center gap-1 rounded bg-zinc-700 hover:bg-zinc-600 px-2.5 py-1 text-xs font-medium text-white transition"
                >
                  {copiedIndex === idx ? "✅ Copied!" : "📋 Copy Code"}
                </button>
              </div>
              {/* Sulod sa Code */}
              <pre className="p-3.5 overflow-x-auto text-xs font-mono text-emerald-300 leading-relaxed">
                <code>{codeBody}</code>
              </pre>
            </div>
          );
        }

        // Normal nga text explanation
        return (
          <p key={idx} className="whitespace-pre-wrap leading-relaxed">
            {part}
          </p>
        );
      })}

      {/* #2: Automatic "Quiz Me" Button sa ubos sa taas nga explanation */}
      {content.length > 120 && onQuizRequest && (
        <div className="pt-2">
          <button
            onClick={() =>
              onQuizRequest(
                `Give me a quick 3-question multiple choice quiz based on what you just explained: "${content.slice(0, 200)}..."`
              )
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/40 bg-purple-500/10 hover:bg-purple-500/20 px-3 py-1 text-xs font-medium text-purple-300 transition"
          >
            📝 Quiz Me (3 Questions)
          </button>
        </div>
      )}
    </div>
  );
}
