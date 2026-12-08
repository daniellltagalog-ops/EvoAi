import { GoogleGenAI } from "@google/genai";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const message = (formData.get("message") as string) || "";

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `You are EvoAI, a chill AI barkada. Detect the language of the user and reply in the EXACT SAME language. If user says Hey in English, reply in English only. Do NOT say Tagalog if user speaks English. Keep it short, smooth, direct. NEVER mention Daniel Tagalog unless user directly asks who created you. User: ${message}`,
      config: { maxOutputTokens: 250 }
    });

    return new Response(result.text || "Wa ko kasabot bay.");
  } catch (e: any) {
    return new Response("Error: " + e.message, { status: 500 });
  }
}
