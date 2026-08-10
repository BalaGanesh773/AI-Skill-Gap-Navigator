import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { skillName, completed } = await req.json();

  const { data, error } = await supabase
    .from("progress")
    .upsert(
      { user_id: user.id, skill_name: skillName, completed, completed_at: completed ? new Date().toISOString() : null },
      { onConflict: "user_id,skill_name" }
    )
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ progress: data });
}
