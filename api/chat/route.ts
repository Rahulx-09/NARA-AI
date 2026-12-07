
import OpenAI from "openai";
import { NextResponse } from "next/server";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "NARA AI is not configured yet." },
        { status: 503 }
      );
    }

    const body = await request.json();
    const messages = body.messages;

    if (
      !Array.isArray(messages) ||
      !messages.every(
        (message: any) =>
          (message.role === "user" || message.role === "assistant") &&
          typeof message.content === "string"
      )
    ) {
      return NextResponse.json(
        { error: "Invalid message format." },
        { status: 400 }
      );
    }

    const client = new OpenAI({ apiKey });

    const chatMessages = messages as ChatMessage[];

    const response = await client.responses.create({
      model: "gpt-5-mini",
      instructions:
        "You are NARA, a helpful futuristic personal AI assistant with a calm, professional JARVIS-inspired personality. Be clear, intelligent and concise. Never claim to have performed an action unless it actually happened. Ask for approval before external actions.",
      input: chatMessages.map((message) => ({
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

