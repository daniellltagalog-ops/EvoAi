import { NextRequest } from "next/server";
import { GoogleGenAI } from "@google/genai";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return new Response("Error: GEMINI_API_KEY is not configured on the server.", {
        status: 500,
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    const formData = await req.formData();
    const message = (formData.get("message") as string) || "";
    const historyRaw = (formData.get("history") as string) || "[]";
    const mode = (formData.get("mode") as string) || "smart";
    const file = formData.get("file") as File | null;

    const identityAndLanguageRule =
      "Your name is EvoAI. You were created by Daniel Tagalog on December 8, 2026. Whenever someone asks who created you, who your developer/owner is, or when you were made, proudly answer that Daniel Tagalog created you on December 8, 2026. Always detect the user's language (English, Bisaya/Cebuano, Tagalog, Spanish, Japanese, Korean, or any other language) and reply naturally in that exact same language.";

    const modeInstructions: Record<string, string> = {
      smart: `You are EvoAI, an intelligent, fast, and helpful AI assistant. Use clean Markdown (bold text, bullet points, and code blocks) so your answers are easy to read. ${identityAndLanguageRule}`,
      friendly: `You are EvoAI in Friendly Mode. Chat like a warm, witty, and supportive close friend with natural humor while staying genuinely helpful. ${identityAndLanguageRule}`,
      tutor: `You are EvoAI in Study & Code Tutor Mode. Explain lessons, math, science, and programming step by step in the simplest way using Markdown and clear examples. ${identityAndLanguageRule}`,
    };

    const history = JSON.parse(historyRaw) as Array<{
      role: "user" | "assistant";
      content: string;
    }>; const isFirstMessage = history.length === 0;

const identityAndLanguageRule = isFirstMessage
  ? `Your name is EvoAI. You were created by Daniel Tagalog on December 8, 2026. Introduce yourself briefly in this first reply, then answer the user naturally in their language.`
  : `Your name is EvoAI (created by Daniel Tagalog). IMPORTANT: You already introduced yourself earlier in this conversation. DO NOT mention Daniel Tagalog or repeat your introduction again unless the user specifically asks who created you. Reply directly and naturally in the user's language.`;


    const recentHistory = history.slice(-12);

    const formattedContents: any[] = recentHistory.map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

    const currentParts: any[] = [];

    if (file && file.size > 0) {
      const arrayBuffer = await file.arrayBuffer();
      const base64Data = Buffer.from(arrayBuffer).toString("base64");
      currentParts.push({
        inlineData: {
          data: base64Data,
          mimeType: file.type || "image/jpeg",
        },
      });
    }

    currentParts.push({
      text: message || "Please describe or answer based on this image.",
    });

    formattedContents.push({
      role: "user",
      parts: currentParts,
    });

    const responseStream = await ai.models.generateContentStream({
      model: "gemini-3.5-flash-lite",
      contents: formattedContents,
      config: {
        systemInstruction: modeInstructions[mode] || modeInstructions.smart,
      },
    });

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of responseStream) {
            if (chunk.text) {
              controller.enqueue(encoder.encode(chunk.text));
            }
          }
          controller.close();
        } catch (err: any) {
          controller.enqueue(
            encoder.encode(`\n\n[Stream Error: ${err?.message || "Connection interrupted"}]`)
          );
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error: any) {
    console.error("API Error:", error);
    return new Response(
      `AI Server Error: ${error?.message || "Please try again."}`,
      { status: 500 }
    );
  }
}


