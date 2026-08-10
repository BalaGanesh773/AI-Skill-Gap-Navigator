# AI Skill Gap Navigator

Transform your resume into a personalized career roadmap. Upload a resume, pick a dream career,
and get an AI-generated skill gap report, a 12-week learning roadmap, project recommendations,
and AI mock interviews.

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React 18, TypeScript, Tailwind CSS, shadcn/ui-style components, Framer Motion, Lucide Icons
- **Backend:** Next.js API Routes
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth (email/password + Google OAuth)
- **Storage:** Supabase Storage (resumes, avatars, certificates)
- **AI:** OpenAI API (`gpt-4o-mini` by default — swap in `src/lib/ai/openai.ts`)

## Getting started

### 1. Install dependencies
```bash
npm install
```

### 2. Set up Supabase
1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL editor, run `supabase/schema.sql` — this creates all tables, RLS policies, and seeds career data.
3. In **Storage**, create three buckets: `resumes`, `profile-images`, `certificates`.
4. In **Authentication → Providers**, enable Email and Google sign-in.

### 3. Configure environment variables
```bash
cp .env.example .env.local
```
Fill in:
- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` — from Supabase Project Settings → API
- `SUPABASE_SERVICE_ROLE_KEY` — same page (keep this secret, server-only)
- `OPENAI_API_KEY` — from platform.openai.com

### 4. Run the dev server
```bash
npm run dev
```
Visit `http://localhost:3000`.

## Project structure

```
src/
  app/
    page.tsx                 # Landing page
    about/, pricing/, contact/, faq/, privacy/, terms/   # Public pages
    (auth)/login/, register/, forgot-password/, reset-password/
    (dashboard)/             # Authenticated app shell + pages
      dashboard/
      upload-resume/
      skill-gap/
      roadmap/
      resources/
      projects/
      mock-interview/
      career-coach/
      profile/
      settings/
    api/                      # Backend routes
      resume/upload/, resume/parse/
      careers/search/
      skill-gap/analyze/
      roadmap/generate/
      progress/update/
      interview/generate/
      chat/
      dashboard/stats/
  components/
    ui/                       # Button, Card, Input, Tabs, Progress, Badge, Avatar...
    layout/                   # Navbar, Sidebar, Footer
  lib/
    supabase/                 # client.ts, server.ts, middleware.ts
    ai/                       # openai.ts, resumeParser.ts, skillGapAnalyzer.ts, roadmapGenerator.ts
    utils.ts
  types/                      # Shared TypeScript types
  middleware.ts                # Refreshes Supabase session on every request
supabase/
  schema.sql                  # Full DB schema, RLS policies, seed data
```

## Build phases (recommended order)

This scaffold already contains all six phases wired together, but if you want to extend it with an AI assistant, work in this order — it keeps changes isolated and easy to debug:

1. **Project setup, auth, Supabase, UI layout** — done in this scaffold.
2. **Resume upload & parsing** — `upload-resume/page.tsx`, `api/resume/upload`, `api/resume/parse`. Wire in a PDF/DOCX text extractor (e.g. `pdf-parse`, `mammoth`) before calling `parseResumeText`.
3. **Skill-gap analysis & roadmap generation** — `skill-gap/page.tsx`, `roadmap/page.tsx`, `api/skill-gap/analyze`, `api/roadmap/generate`. Currently the pages show sample data; connect them to the API routes with `fetch` + `useEffect`/`useState`.
4. **Dashboard & progress tracking** — `dashboard/page.tsx`, `api/progress/update`, `api/dashboard/stats`.
5. **AI career coach & mock interviews** — `career-coach/page.tsx`, `mock-interview/page.tsx` are already wired to `api/chat` and `api/interview/generate`.
6. **Polish** — animations (Framer Motion), empty states, loading skeletons, testing, then deploy.

## Notes

- Several dashboard pages currently render illustrative sample data (skills, progress bars) so the UI is immediately visible. Replace these with real `fetch` calls to the API routes once you've run through Phase 2–4.
- Resume text extraction (PDF/DOCX → plain text) is not yet wired into `api/resume/upload` — add `pdf-parse` (already in `package.json`) or `mammoth` for DOCX, then pipe the extracted text into `api/resume/parse`.
- All AI calls run server-side in API routes so your `OPENAI_API_KEY` is never exposed to the browser.

## Deployment

- **Frontend:** Deploy to [Vercel](https://vercel.com) — connect this repo and add the same environment variables from `.env.local`.
- **Database/Auth/Storage:** Already hosted on Supabase — no extra deployment needed.
