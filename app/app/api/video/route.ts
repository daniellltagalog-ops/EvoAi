export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();
    const falKey = process.env.FAL_KEY;

    if (!falKey) {
      return Response.json({ error: "Wala pay FAL_KEY sa Vercel." }, { status: 500 });
    }

    const res = await fetch("https://fal.run", {
      method: "POST",
      headers: {
        Authorization: `Key ${falKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: prompt,
        aspect_ratio: "16:9",
      }),
    });

    const data = await res.json();

    if (!res.ok || !data?.video?.url) {
      return Response.json(
        { error: data?.detail || data?.message || "Napakyas paghimo og video." },
        { status: 500 }
      );
    }

    return Response.json({ videoUrl: data.video.url });
  } catch (e: any) {
    return Response.json({ error: e?.message || "Naay error sa server." }, { status: 500 });
  }
}
