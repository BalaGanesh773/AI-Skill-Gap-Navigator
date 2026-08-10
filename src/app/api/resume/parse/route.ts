import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { parseResumeText } from "@/lib/ai/resumeParser";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { resumeId, resumeText } = await req.json();
  if (!resumeText) return NextResponse.json({ error: "resumeText is required" }, { status: 400 });

  const parsed = await parseResumeText(resumeText);

  const { error } = await supabase.from("resumes").update({ parsed_json: parsed }).eq("id", resumeId).eq("user_id", user.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ parsed });
}
