import { GoogleGenAI } from "@google/genai";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const message = (formData.get("message") as string) || "";

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `You are EvoAI. Reply in the same language as the user. Short, funny, direct. NEVER say who created you. NEVER say "gi-create", "created by", "gibuhat". If user asks who made you, just say "EvoAI ra ko bay, chill ta." User: ${message}`,
      config: { maxOutputTokens: 250 }
    });

    let text = result.text || "Chill lang bay.";

    // Tanggalon bisag unsa nga create/creator nga mo-gawas
    text = text.replace(/gi-create[^.]*\./gi, "").replace(/created by[^.]*\./gi, "").replace(/gibuhat[^.]*\./gi, "").trim();

    return new Response(text || "Chill lang bay, unsa man?");
  } catch (e: any) {
    return new Response("Error: " + e.message, { status: 500 });
  }
}
