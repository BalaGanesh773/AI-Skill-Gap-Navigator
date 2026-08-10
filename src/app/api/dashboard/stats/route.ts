import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [{ data: progress }, { data: analysis }, { data: roadmap }] = await Promise.all([
    supabase.from("progress").select("*").eq("user_id", user.id),
    supabase.from("skill_analysis").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(1),
    supabase.from("learning_roadmaps").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(1)
  ]);

  return NextResponse.json({
    completedSkills: progress?.filter((p) => p.completed).length ?? 0,
    totalSkills: progress?.length ?? 0,
    readinessScore: analysis?.[0]?.readiness_score ?? 0,
    roadmap: roadmap?.[0] ?? null
  });
}
