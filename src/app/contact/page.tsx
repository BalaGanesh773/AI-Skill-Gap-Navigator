import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-20">
        <h1 className="text-3xl font-semibold">Contact us</h1>
        <div className="mt-6 space-y-4 text-muted leading-relaxed">
          <p>Have a question or feedback? Reach us at support@skillgapnavigator.app</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
