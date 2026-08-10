import { NextRequest, NextResponse } from "next/server";
import { openai, AI_MODEL } from "@/lib/ai/openai";

export async function POST(req: NextRequest) {
  const { role } = await req.json();
  if (!role) return NextResponse.json({ error: "role is required" }, { status: 400 });

  const completion = await openai.chat.completions.create({
    model: AI_MODEL,
    temperature: 0.5,
    messages: [
      {
        role: "system",
        content:
          "You generate mock interview questions. Return ONLY a JSON array of 8 strings mixing behavioral, technical, coding, and scenario-based questions for the given role."
      },
      { role: "user", content: `Role: ${role}` }
    ]
  });

  const raw = completion.choices[0]?.message?.content ?? "[]";
  let questions: string[] = [];
  try {
    questions = JSON.parse(raw.replace(/```json|```/g, "").trim());
  } catch {
    questions = [];
  }

  return NextResponse.json({ questions });
}
