import { GoogleGenAI } from "@google/genai";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const message = (formData.get("message") as string) || "";

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

    const result = await ai.models.generateContent({
      model: "gemini-2.0-flash-lite",
      contents: `You are EvoAI, created by Daniel Tagalog. Answer in Bisaya-Taglish, short. Question: ${message}`,
      config: { maxOutputTokens: 300 }
    });

    return new Response(result.text || "Wa ko kasabot bay, usba daw.");
  } catch (e: any) {
    return new Response("Error: " + e.message, { status: 500 });
  }
}


