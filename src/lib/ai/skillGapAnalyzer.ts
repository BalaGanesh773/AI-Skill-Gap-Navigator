import { openai, AI_MODEL } from "./openai";

const SYSTEM_PROMPT = `You are a career skills analyst. Compare a candidate's current skills
against the skills required for a target career. Return ONLY valid JSON with this exact shape:
{
  "current_skills": string[],
  "missing_skills": string[],
  "recommended_skills": string[],
  "priority_score": { [skill: string]: number },
  "readiness_score": number
}
readiness_score is 0-100. priority_score values are 1(low)-5(critical) per missing skill.`;

export async function analyzeSkillGap(
  currentSkills: string[],
  targetCareer: string,
  requiredSkills: string[]
) {
  const completion = await openai.chat.completions.create({
    model: AI_MODEL,
    temperature: 0.3,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      {
        role: "user",
        content: `Candidate skills: ${JSON.stringify(currentSkills)}
Target career: ${targetCareer}
Required skills for this career: ${JSON.stringify(requiredSkills)}`
      }
    ]
  });

  const raw = completion.choices[0]?.message?.content ?? "{}";
  return JSON.parse(raw.replace(/```json|```/g, "").trim());
}
