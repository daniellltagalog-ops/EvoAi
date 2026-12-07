import { NextRequest } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const message = (formData.get("message") as string) || "";
    const historyRaw = (formData.get("history") as string) || "[]";
    const file = formData.get("file") as File | null;

    if (!process.env.GEMINI_API_KEY) {
      return new Response("Error: Wala pa naka-set ang GEMINI_API_KEY.", {
        status: 500,
      });
    }

    const history = JSON.parse(historyRaw) as Array<{
      role: "user" | "assistant";
      content: string;
    }>;

    const formattedContents: any[] = history.map((msg) => ({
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
      text: message || "Palihug ihulagway o tubaga kini nga file.",
    });

    formattedContents.push({
      role: "user",
      parts: currentParts,
    });

    const responseStream = await ai.models.generateContentStream({
      model: "gemini-3.8-flash",
      contents: formattedContents,
      config: {
        systemInstruction:
          "Ikaw si EvoAI, usa ka maalamon, abtik, ug matinabangon nga AI assistant. Gamita ang Markdown (bold, bullet points, ug code blocks) aron limpyo ug sayon basahon ang imong tubag. Tubaga ang user sa pinulongan nga iyang gigamit (Bisaya, Tagalog, o English).",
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
        } catch (err) {
          controller.error(err);
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error) {
    console.error("Streaming Error:", error);
    return new Response("Naay error sa AI server. Palihug sulayi pag-usab.", {
      status: 500,
    });
  }
}
