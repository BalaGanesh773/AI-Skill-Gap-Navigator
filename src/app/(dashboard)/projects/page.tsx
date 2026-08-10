import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const projects = [
  { title: "Spam Detection Classifier", difficulty: "Beginner", skills: ["Python", "scikit-learn"] },
  { title: "Face Recognition App", difficulty: "Intermediate", skills: ["OpenCV", "PyTorch"] },
  { title: "Object Detection Pipeline", difficulty: "Advanced", skills: ["PyTorch", "YOLO"] },
  { title: "Medical Diagnosis Assistant", difficulty: "Advanced", skills: ["Deep Learning", "Healthcare data"] },
  { title: "Customer Support Chatbot", difficulty: "Intermediate", skills: ["LLMs", "LangChain"] },
  { title: "Movie Recommendation Engine", difficulty: "Intermediate", skills: ["Pandas", "Collaborative filtering"] }
];

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Recommended projects</h1>
        <p className="text-muted">Based on your missing skills for AI Engineer</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <Card key={p.title} className="card-glow">
            <CardHeader>
              <CardTitle className="text-base">{p.title}</CardTitle>
              <CardDescription>{p.difficulty}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {p.skills.map((s) => <Badge key={s} variant="outline">{s}</Badge>)}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
