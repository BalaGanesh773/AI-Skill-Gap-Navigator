import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { analyzeSkillGap } from "@/lib/ai/skillGapAnalyzer";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { currentSkills, careerId } = await req.json();

  const { data: career, error: careerError } = await supabase
    .from("careers")
    .select("*")
    .eq("id", careerId)
    .single();
  if (careerError || !career) return NextResponse.json({ error: "Career not found" }, { status: 404 });

  const analysis = await analyzeSkillGap(currentSkills ?? [], career.career_name, career.required_skills ?? []);

  const { data: saved, error } = await supabase
    .from("skill_analysis")
    .insert({
      user_id: user.id,
      career_id: careerId,
      current_skills: analysis.current_skills,
      missing_skills: analysis.missing_skills,
      readiness_score: analysis.readiness_score
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ analysis: saved });
}
