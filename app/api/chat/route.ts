
import { NextRequest } from "next/server";
import { GoogleGenAI } from "@google/genai";

export const dynamic = "force-dynamic";

const MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.5-flash",
];

];

export async function POST(req: NextRequest) {
  try {
    const apiKeys = [
      process.env.GEMINI_API_KEY?.trim(),
      process.env.GEMINI_API_KEY_2?.trim(),
      process.env.GEMINI_API_KEY_3?.trim(),
    ].filter((k): k is string => Boolean(k));

    if (apiKeys.length === 0) {
      return new Response("Error: GEMINI_API_KEY is not configured on the server.", {
        status: 500,
      });
    }

    const formData = await req.formData();
    const message = (formData.get("message") as string) || "";
    const historyRaw = (formData.get("history") as string) || "[]";
    const mode = (formData.get("mode") as string) || "smart";
    const file = formData.get("file") as File | null;

    const history = JSON.parse(historyRaw) as Array<{
      role: "user" | "assistant";
      content: string;
    }>;
    const isFirstMessage = history.length === 0;

    const identityAndLanguageRule = isFirstMessage
      ? `Your name is EvoAI. You were created by Daniel Tagalog on December 8, 2026. Introduce yourself briefly in the user's language.`
      : `Your name is EvoAI (created by Daniel Tagalog). IMPORTANT: You already introduced yourself, so DO NOT repeat your introduction or creator name unless asked.`;

    const modeInstructions: Record<string, string> = {
      smart: `You are EvoAI, an intelligent, fast, and helpful AI assistant. Use clear formatting and markdown. ${identityAndLanguageRule}`,
      friendly: `You are EvoAI in Friendly Mode. Chat like a warm, witty, and supportive friend. ${identityAndLanguageRule}`,
      tutor: `You are EvoAI in Study & Code Tutor Mode. Explain lessons, math, science, and programming step by step. ${identityAndLanguageRule}`,
    };

    const recentHistory = history.slice(-6);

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

    const systemInstruction = modeInstructions[mode] || modeInstructions.smart;

    let responseStream: any = null;
    let lastError: any = null;

    // Try every API key and fallback model until one succeeds
    for (const key of apiKeys) {
      const ai = new GoogleGenAI({ apiKey: key });
      for (const modelName of MODELS) {
        try {
          responseStream = await ai.models.generateContentStream({
            model: modelName,
            contents: formattedContents,
            config: {
              systemInstruction,
            },
          });
          if (responseStream) break;
        } catch (err: any) {
          lastError = err;
          continue;
        }
      }
      if (responseStream) break;
    }

    if (!responseStream) {
      throw lastError || new Error("All API keys and models are currently busy.");
    }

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


