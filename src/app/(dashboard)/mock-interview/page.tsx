"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mic } from "lucide-react";

export default function MockInterviewPage() {
  const [role, setRole] = useState("AI Engineer");
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<string[] | null>(null);

  async function generate() {
    setLoading(true);
    const res = await fetch("/api/interview/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role })
    });
    const data = await res.json();
    setQuestions(data.questions ?? []);
    setLoading(false);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">AI mock interview</h1>
        <p className="text-muted">Practice behavioral, technical, and scenario-based questions.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Choose a role</CardTitle>
          <CardDescription>We&apos;ll generate tailored interview questions</CardDescription>
        </CardHeader>
        <CardContent className="flex gap-3">
          <Input value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g. Frontend Developer" />
          <Button onClick={generate} disabled={loading}>
            <Mic size={16} /> {loading ? "Generating..." : "Generate"}
          </Button>
        </CardContent>
      </Card>

      {questions && (
        <Card>
          <CardHeader><CardTitle>Your questions</CardTitle></CardHeader>
          <CardContent>
            <ol className="list-inside list-decimal space-y-3 text-sm">
              {questions.map((q, i) => <li key={i}>{q}</li>)}
            </ol>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
