import { openai, AI_MODEL } from "./openai";
import type { ParsedResume } from "@/types";

const SYSTEM_PROMPT = `You are a resume parsing engine. Extract structured data from raw resume text.
Return ONLY valid JSON with this exact shape and nothing else:
{
  "name": string,
  "email": string,
  "skills": string[],
  "projects": string[],
  "experience": string[],
  "education": string[],
  "certifications": string[],
  "languages": string[]
}`;

export async function parseResumeText(resumeText: string): Promise<ParsedResume> {
  const completion = await openai.chat.completions.create({
    model: AI_MODEL,
    temperature: 0.2,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: resumeText }
    ]
  });

  const raw = completion.choices[0]?.message?.content ?? "{}";
  const cleaned = raw.replace(/```json|```/g, "").trim();

  try {
    return JSON.parse(cleaned) as ParsedResume;
  } catch {
    return {
      skills: [],
      projects: [],
      experience: [],
      education: [],
      certifications: [],
      languages: []
    };
  }
}
