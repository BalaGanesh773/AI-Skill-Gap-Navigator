import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Skill Gap Navigator — Your Personalized Career Roadmap",
  description:
    "Upload your resume, pick a dream career, and get an AI-generated skill gap analysis, learning roadmap, and interview prep."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
