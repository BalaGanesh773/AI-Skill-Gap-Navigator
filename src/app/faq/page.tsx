import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-20">
        <h1 className="text-3xl font-semibold">Frequently asked questions</h1>
        <div className="mt-6 space-y-4 text-muted leading-relaxed">
          <p><strong>Is my resume data private?</strong> Yes — resumes are stored securely in Supabase Storage and only used to power your own analysis.</p><p><strong>What file types are supported?</strong> PDF and DOCX, up to 10MB.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
