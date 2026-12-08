export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt || !prompt.trim()) {
      return Response.json(
        { error: "Please enter a video prompt." },
        { status: 400 }
      );
    }

    const falKey = process.env.FAL_KEY;
    if (!falKey) {
      return Response.json(
        { error: "FAL_KEY is missing in Vercel Environment Variables." },
        { status: 500 }
      );
    }

    const endpoint = ["https://fal.run", "fal-ai", "wan", "v2.1", "text-to-video"].join("/");

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Key ${falKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: prompt.trim(),
        aspect_ratio: "16:9",
      }),
    });

    const rawText = await res.text();
    let data: any;
    try {
      data = JSON.parse(rawText);
    } catch {
      return Response.json(
        { error: `Invalid response from fal.ai (${res.status}): ${rawText.slice(0, 120)}` },
        { status: 500 }
      );
    }

    if (!res.ok || !data?.video?.url) {
      return Response.json(
        { error: data?.detail || data?.message || "Failed to generate video." },
        { status: 500 }
      );
    }

    return Response.json({ videoUrl: data.video.url });
  } catch (e: any) {
    return Response.json(
      { error: e?.message || "Internal server error." },
      { status: 500 }
    );
  }
}
