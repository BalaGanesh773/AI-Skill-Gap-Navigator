import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Flame, GraduationCap, Target, Clock } from "lucide-react";

const stats = [
  { label: "Resume score", value: "78/100", icon: GraduationCap },
  { label: "Readiness score", value: "62%", icon: Target },
  { label: "Learning streak", value: "5 days", icon: Flame },
  { label: "Hours logged", value: "24h", icon: Clock }
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Welcome back 👋</h1>
        <p className="text-muted">Here&apos;s where your career roadmap stands today.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="card-glow">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted">{s.label}</p>
                <p className="mt-1 text-xl font-semibold">{s.value}</p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <s.icon size={18} />
              </span>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Roadmap progress</CardTitle>
            <CardDescription>AI Engineer · 12-week plan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {[
              { week: "Week 1–2 · Python & Math Foundations", value: 100 },
              { week: "Week 3–5 · ML Fundamentals", value: 65 },
              { week: "Week 6–8 · Deep Learning", value: 20 },
              { week: "Week 9–12 · Capstone Project", value: 0 }
            ].map((r) => (
              <div key={r.week}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span>{r.week}</span>
                  <span className="text-muted">{r.value}%</span>
                </div>
                <Progress value={r.value} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Missing skills</CardTitle>
            <CardDescription>Prioritized for AI Engineer</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Badge variant="error">PyTorch</Badge>
            <Badge variant="error">MLOps</Badge>
            <Badge variant="warning">Docker</Badge>
            <Badge variant="warning">SQL</Badge>
            <Badge variant="outline">Statistics</Badge>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
