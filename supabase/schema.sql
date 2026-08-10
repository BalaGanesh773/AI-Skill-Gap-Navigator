-- AI Skill Gap Navigator — Supabase schema
-- Run this in the Supabase SQL editor.

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text unique,
  avatar_url text,
  country text,
  education text,
  university text,
  experience_level text,
  current_skills jsonb default '[]',
  dream_career text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  file_url text not null,
  parsed_json jsonb,
  uploaded_at timestamptz default now()
);

create table if not exists public.careers (
  id uuid primary key default gen_random_uuid(),
  career_name text not null,
  description text,
  required_skills jsonb default '[]'
);

create table if not exists public.skill_analysis (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  career_id uuid references public.careers(id) on delete cascade,
  current_skills jsonb default '[]',
  missing_skills jsonb default '[]',
  readiness_score int default 0,
  created_at timestamptz default now()
);

create table if not exists public.learning_roadmaps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  career_id uuid references public.careers(id) on delete cascade,
  roadmap_json jsonb default '[]',
  created_at timestamptz default now()
);

create table if not exists public.progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  skill_name text not null,
  completed boolean default false,
  completed_at timestamptz,
  unique (user_id, skill_name)
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  difficulty text,
  required_skills jsonb default '[]'
);

create table if not exists public.interview_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  career_id uuid references public.careers(id) on delete cascade,
  feedback_json jsonb default '{}',
  created_at timestamptz default now()
);

-- Row Level Security
alter table public.users enable row level security;
alter table public.resumes enable row level security;
alter table public.skill_analysis enable row level security;
alter table public.learning_roadmaps enable row level security;
alter table public.progress enable row level security;
alter table public.interview_sessions enable row level security;

create policy "Users can view own profile" on public.users for select using (auth.uid() = id);
create policy "Users can update own profile" on public.users for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.users for insert with check (auth.uid() = id);

create policy "Users can manage own resumes" on public.resumes for all using (auth.uid() = user_id);
create policy "Users can manage own skill analysis" on public.skill_analysis for all using (auth.uid() = user_id);
create policy "Users can manage own roadmaps" on public.learning_roadmaps for all using (auth.uid() = user_id);
create policy "Users can manage own progress" on public.progress for all using (auth.uid() = user_id);
create policy "Users can manage own interviews" on public.interview_sessions for all using (auth.uid() = user_id);

-- careers and projects are public read
alter table public.careers enable row level security;
alter table public.projects enable row level security;
create policy "Anyone can read careers" on public.careers for select using (true);
create policy "Anyone can read projects" on public.projects for select using (true);

-- Seed a few careers
insert into public.careers (career_name, description, required_skills) values
  ('Frontend Developer', 'Builds user interfaces for the web.', '["HTML","CSS","JavaScript","React","TypeScript","Git","Responsive Design"]'),
  ('Backend Developer', 'Builds server-side logic and APIs.', '["Node.js","Databases","REST APIs","Authentication","Docker","SQL"]'),
  ('Full Stack Developer', 'Builds both frontend and backend.', '["JavaScript","React","Node.js","SQL","Git","APIs"]'),
  ('Data Scientist', 'Extracts insights from data.', '["Python","Statistics","Pandas","Machine Learning","SQL","Data Visualization"]'),
  ('AI Engineer', 'Builds and deploys AI/ML systems.', '["Python","PyTorch","Machine Learning","MLOps","Docker","SQL","LLMs"]'),
  ('Machine Learning Engineer', 'Productionizes ML models.', '["Python","TensorFlow","MLOps","Docker","Kubernetes","Statistics"]'),
  ('Cybersecurity Analyst', 'Protects systems from threats.', '["Networking","Linux","SIEM Tools","Threat Analysis","Python"]'),
  ('DevOps Engineer', 'Automates infra and deployment.', '["Docker","Kubernetes","CI/CD","AWS","Linux","Terraform"]'),
  ('UI/UX Designer', 'Designs usable, delightful interfaces.', '["Figma","User Research","Wireframing","Prototyping","Design Systems"]'),
  ('Cloud Engineer', 'Builds and manages cloud infrastructure.', '["AWS","Terraform","Networking","Docker","Kubernetes","Linux"]')
on conflict do nothing;

-- Storage buckets (create via Supabase Dashboard or CLI):
-- resumes, profile-images, certificates
