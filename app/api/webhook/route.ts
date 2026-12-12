export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("Webhook nadawat:", body);
    return Response.json({ ok: true, message: "Webhook mo gana na!" });
  } catch {
    return Response.json({ ok: true, message: "Webhook mo gana na!" });
  }
}

export async function GET() {
  return Response.json({ ok: true, message: "Webhook mo gana na!" });
}