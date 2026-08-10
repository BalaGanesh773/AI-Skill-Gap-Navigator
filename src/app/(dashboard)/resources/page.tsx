import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const resources = [
  { title: "PyTorch for Deep Learning", platform: "freeCodeCamp", level: "Beginner", cost: "Free" },
  { title: "Machine Learning Specialization", platform: "Coursera", level: "Intermediate", cost: "Paid" },
  { title: "Docker & Kubernetes Essentials", platform: "Microsoft Learn", level: "Beginner", cost: "Free" },
  { title: "MLOps Zoomcamp", platform: "GitHub / YouTube", level: "Intermediate", cost: "Free" },
  { title: "Applied ML with Kaggle", platform: "Kaggle Learn", level: "Beginner", cost: "Free" }
];

export default function ResourcesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Learning resources</h1>
        <p className="text-muted">Curated for your missing skills</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {resources.map((r) => (
          <Card key={r.title} className="card-glow">
            <CardHeader>
              <CardTitle className="text-base">{r.title}</CardTitle>
              <CardDescription>{r.platform}</CardDescription>
            </CardHeader>
            <CardContent className="flex gap-2">
              <Badge variant="outline">{r.level}</Badge>
              <Badge variant={r.cost === "Free" ? "accent" : "default"}>{r.cost}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
