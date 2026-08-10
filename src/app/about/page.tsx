import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-20">
        <h1 className="text-3xl font-semibold">About AI Skill Gap Navigator</h1>
        <div className="mt-6 space-y-4 text-muted leading-relaxed">
          <p>We help students, career switchers, and professionals figure out exactly which skills stand between them and their dream job — then build a week-by-week plan to close that gap.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
