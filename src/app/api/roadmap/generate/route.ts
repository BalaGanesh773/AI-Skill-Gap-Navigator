import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateRoadmap } from "@/lib/ai/roadmapGenerator";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { careerId, careerName, missingSkills } = await req.json();

  const roadmap = await generateRoadmap(careerName, missingSkills ?? []);

  const { data: saved, error } = await supabase
    .from("learning_roadmaps")
    .insert({ user_id: user.id, career_id: careerId, roadmap_json: roadmap })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ roadmap: saved });
}
