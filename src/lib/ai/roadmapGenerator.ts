import { openai, AI_MODEL } from "./openai";

const SYSTEM_PROMPT = `You are a curriculum designer. Build a 12-week personalized learning roadmap
to close a candidate's skill gap for a target career. Return ONLY valid JSON: an array of 12 objects,
each shaped as:
{
  "week": number,
  "goals": string[],
  "resources": [{ "title": string, "url": string, "type": "free" | "paid", "level": "beginner" | "intermediate" | "advanced" }],
  "mini_project": string,
  "quiz": string[],
  "estimated_hours": number
}`;

export async function generateRoadmap(targetCareer: string, missingSkills: string[]) {
  const completion = await openai.chat.completions.create({
    model: AI_MODEL,
    temperature: 0.4,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      {
        role: "user",
        content: `Target career: ${targetCareer}
Missing skills to prioritize: ${JSON.stringify(missingSkills)}`
      }
    ]
  });

  const raw = completion.choices[0]?.message?.content ?? "[]";
  return JSON.parse(raw.replace(/```json|```/g, "").trim());
}
