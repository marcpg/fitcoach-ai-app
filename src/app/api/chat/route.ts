import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { chatInput, sessionId } = await req.json();

  if (!chatInput || typeof chatInput !== "string") {
    return NextResponse.json(
      { error: "chatInput is required" },
      { status: 400 }
    );
  }
  if (!sessionId || typeof sessionId !== "string") {
    return NextResponse.json(
      { error: "sessionId is required" },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { error: "Webhook not configured" },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chatInput, sessionId }),
    });

    if (!response.ok) {
      throw new Error(`Webhook returned ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json({ output: data.output });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to get response from coach" },
      { status: 502 }
    );
  }
}
