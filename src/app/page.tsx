import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, FileSearch, Target, Map, Mic, Sparkles } from "lucide-react";

const steps = [
  { n: "01", title: "Upload your resume", desc: "PDF or DOCX. Our AI extracts your real skills, projects, and experience in seconds." },
  { n: "02", title: "Pick a dream career", desc: "Frontend, Data Science, AI Engineering, DevOps — browse or search from real industry skill profiles." },
  { n: "03", title: "See your exact gap", desc: "A readiness score, missing skills ranked by priority, and the skills you can already check off." },
  { n: "04", title: "Follow a 12-week roadmap", desc: "Weekly goals, curated resources, mini-projects, and quizzes — built around what you're actually missing." }
];

const features = [
  { icon: FileSearch, title: "AI Resume Parsing", desc: "Extracts skills, education, and experience with an LLM tuned for resumes, not generic text." },
  { icon: Target, title: "Skill Gap Reports", desc: "Current vs. missing vs. recommended skills, scored and prioritized for your target role." },
  { icon: Map, title: "12-Week Roadmaps", desc: "Structured weekly plans with resources, mini-projects, and quizzes you can track." },
  { icon: Mic, title: "AI Mock Interviews", desc: "Behavioral, technical, and scenario questions with feedback on accuracy and confidence." }
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <section className="gradient-hero relative overflow-hidden px-6 py-24 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted">
            <Sparkles size={14} className="text-accent" />
            Know the exact 12 weeks between you and your dream role
          </div>
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            Turn your resume into a{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              career roadmap
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
            Stop guessing which skills to learn next. Upload your resume, choose a target role, and
            get an AI-built plan that closes the exact gap between where you are and where you want to be.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/register">
                Analyze my resume <ArrowRight size={18} />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/about">See how it works</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-2xl font-semibold md:text-3xl">From resume to roadmap in four steps</h2>
          <div className="grid gap-6 md:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-border p-6">
                <span className="text-sm font-mono text-primary">{s.n}</span>
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-card/30 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-2xl font-semibold md:text-3xl">Everything you need to close the gap</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <Card key={f.title} className="card-glow">
                <CardHeader>
                  <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <f.icon size={20} />
                  </span>
                  <CardTitle className="text-base">{f.title}</CardTitle>
                  <CardDescription>{f.desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-gradient-to-br from-primary/10 to-accent/10 p-10 text-center">
          <h2 className="text-2xl font-semibold md:text-3xl">Ready to see your gap?</h2>
          <p className="mt-3 text-muted">Free to start. No credit card required.</p>
          <Button size="lg" className="mt-8" asChild>
            <Link href="/register">Create your free account</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
