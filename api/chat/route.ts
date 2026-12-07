import OpenAI from "openai";
import { NextResponse } from "next/server";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function isChatMessage(message: unknown): message is ChatMessage {
  if (typeof message !== "object" || message === null) {
    return false;
  }

  const candidate = message as Record<string, unknown>;

  return (
    (candidate.role === "user" || candidate.role === "assistant") &&
    typeof candidate.content === "string" &&
    candidate.content.trim().length > 0
  );
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "NARA AI is not configured yet." },
        { status: 503 }
      );
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON body." },
        { status: 400 }
      );
    }

    if (typeof body !== "object" || body === null) {
      return NextResponse.json(
        { error: "Invalid message format." },
        { status: 400 }
      );
    }

    const messages = (body as Record<string, unknown>).messages;

    if (
      !Array.isArray(messages) ||
      messages.length === 0 ||
      !messages.every(isChatMessage)
    ) {
      return NextResponse.json(
        { error: "Invalid message format." },
        { status: 400 }
      );
    }

    const client = new OpenAI({ apiKey });

    const response = await client.responses.create({
      model: "gpt-5-mini",
      instructions:
        "You are NARA, a helpful futuristic personal AI assistant with a calm, professional JARVIS-inspired personality. Be clear, intelligent and concise. Never claim to have performed an action unless it actually happened. Ask for approval before external actions.",
      input: messages.map((message) => ({
        role: message.role,
        content: message.content,
      })),
    });

    return NextResponse.json({
      reply: response.output_text,
    });
  } catch (error) {
    console.error("NARA API error:", error);

    return NextResponse.json(
      { error: "NARA encountered an error. Please try again." },
      { status: 500 }
    );
  }
}
