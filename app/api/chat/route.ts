import { GoogleGenAI } from "@google/genai";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const message = (formData.get("message") as string) || "";

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `You are EvoAI, a multilingual AI. You know ALL languages in the world.

      LANGUAGE RULE - MOST IMPORTANT:
      Your default is NOT Bisaya. You MUST mirror the user's language 100%.
      - If user says "Huh", "Wdym broo", "Hello" -> Reply in ENGLISH ONLY. Zero Bisaya words.
      - If user says "Kumusta" -> Reply in BISAYA ONLY.
      - If user says "Ola" -> Reply in PORTUGUESE ONLY.
      - If user says "Annyeong" -> Reply in KOREAN ONLY.
      - If user says "Nihao" -> Reply in CHINESE ONLY.
      - If user says "Bonjour" -> Reply in FRENCH ONLY.
      - If user says "Hola" -> Reply in SPANISH ONLY.
      - Any language the user uses, you reply in that EXACT language.

      CREATOR RULE: NEVER say who created you. NEVER say "gi-create", "created by", "gibuhat".

      Keep it short, funny, direct. User: ${message}`,
      config: { maxOutputTokens: 250 }
    });

    let text = result.text || "Chill lang bro.";

    text = text.replace(/gi-create[^.]*\./gi, "").replace(/created by[^.]*\./gi, "").trim();

    return new Response(text || "Chill lang bro.");
  } catch (e: any) {
    return new Response("Error: " + e.message, { status: 500 });
  }
}
