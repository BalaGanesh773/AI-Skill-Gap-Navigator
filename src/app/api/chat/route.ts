import { NextRequest, NextResponse } from "next/server";
import { openai, AI_MODEL } from "@/lib/ai/openai";

export async function POST(req: NextRequest) {
  const { messages } = await req.json();

  const completion = await openai.chat.completions.create({
    model: AI_MODEL,
    temperature: 0.6,
    messages: [
      {
        role: "system",
        content:
          "You are a supportive, practical AI career coach helping the user close their skill gap and reach their target career. Keep answers concise and actionable."
      },
      ...messages.map((m: { role: string; content: string }) => ({ role: m.role, content: m.content }))
    ]
  });

  const reply = completion.choices[0]?.message?.content ?? "";
  return NextResponse.json({ reply });
}
