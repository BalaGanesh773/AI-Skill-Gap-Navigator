import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function SkillGapPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Skill gap analysis</h1>
        <p className="text-muted">Target career: <span className="font-medium text-foreground">AI Engineer</span></p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Industry readiness</CardTitle>
          <CardDescription>How close your current skill set is to the target role</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-2 flex items-baseline justify-between">
            <span className="text-3xl font-semibold">62%</span>
            <span className="text-sm text-muted">Readiness score</span>
          </div>
          <Progress value={62} />
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader><CardTitle className="text-base">Current skills</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {["Python", "SQL", "Pandas", "scikit-learn", "Git"].map((s) => (
              <Badge key={s} variant="accent">{s}</Badge>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Missing skills</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {["PyTorch", "MLOps", "Docker", "Kubernetes"].map((s) => (
              <Badge key={s} variant="error">{s}</Badge>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Recommended</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {["LangChain", "Vector DBs", "AWS SageMaker"].map((s) => (
              <Badge key={s} variant="outline">{s}</Badge>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
