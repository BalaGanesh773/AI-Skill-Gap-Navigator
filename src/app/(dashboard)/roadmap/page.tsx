import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const weeks = Array.from({ length: 12 }, (_, i) => ({
  week: i + 1,
  goals: ["Core concept deep dive", "Hands-on practice", "Build & ship"],
  project: `Mini project #${i + 1}`,
  hours: 8 + (i % 3) * 2
}));

export default function RoadmapPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Your 12-week roadmap</h1>
        <p className="text-muted">Personalized for: AI Engineer</p>
      </div>

      <Tabs defaultValue="1">
        <TabsList className="flex-wrap">
          {weeks.map((w) => (
            <TabsTrigger key={w.week} value={String(w.week)}>W{w.week}</TabsTrigger>
          ))}
        </TabsList>
        {weeks.map((w) => (
          <TabsContent key={w.week} value={String(w.week)}>
            <Card>
              <CardHeader>
                <CardTitle>Week {w.week}</CardTitle>
                <CardDescription>{w.hours} estimated hours</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="mb-2 text-sm font-medium">Learning goals</p>
                  <ul className="list-inside list-disc space-y-1 text-sm text-muted">
                    {w.goals.map((g) => <li key={g}>{g}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="mb-2 text-sm font-medium">Mini project</p>
                  <Badge variant="accent">{w.project}</Badge>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
