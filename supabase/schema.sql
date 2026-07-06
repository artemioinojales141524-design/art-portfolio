-- Automation Showroom schema (spec Section 4).
-- Run in the Supabase SQL editor, then fill .env.local with the project keys.

-- Case study metadata (content itself is MDX in repo)
create table projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null,              -- 'ghl' | 'n8n' | 'apps_script' | 'hybrid'
  summary text,
  featured boolean default false,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- Outcome metrics shown on cards ("40 hrs/mo saved")
create table project_metrics (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  label text not null,                 -- 'Hours saved / month'
  value text not null,                 -- '40+'
  sort_order int default 0
);

-- Replayable demo definitions (nodes, edges, steps) as JSONB
create table demo_definitions (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  project_id uuid references projects(id),
  kind text not null,                  -- 'workflow_replay' | 'dashboard' | 'simulator'
  definition jsonb not null,           -- { nodes: [], edges: [], steps: [] }
  updated_at timestamptz default now()
);

-- Seeded fake data for dashboard/tracker demos
create table demo_seed_data (
  id uuid primary key default gen_random_uuid(),
  demo_slug text not null,
  dataset text not null,               -- 'caregivers' | 'timesheet_rows' | 'sample_emails'
  payload jsonb not null
);

-- Lead capture
create table leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  message text,
  source_page text,
  demo_interactions jsonb,             -- snapshot of which demos they used
  created_at timestamptz default now()
);

-- Engagement analytics
create table analytics_events (
  id bigint generated always as identity primary key,
  session_id text not null,
  event text not null,                 -- 'demo_started' | 'demo_completed' | 'cta_clicked' | 'lead_submitted'
  demo_slug text,
  page text,
  metadata jsonb,
  created_at timestamptz default now()
);

-- Testimonials
create table testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  author text not null,
  role text,
  visible boolean default true,
  sort_order int default 0
);

-- Optional: AI concierge sessions (Phase 4)
create table chat_sessions (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  messages jsonb not null default '[]',
  created_at timestamptz default now()
);

-- ---------------------------------------------------------------------------
-- RLS: enable on all tables. Public may read catalog/testimonial data and
-- insert leads + analytics events. No public read on leads/chat_sessions.
-- ---------------------------------------------------------------------------
alter table projects enable row level security;
alter table project_metrics enable row level security;
alter table demo_definitions enable row level security;
alter table demo_seed_data enable row level security;
alter table leads enable row level security;
alter table analytics_events enable row level security;
alter table testimonials enable row level security;
alter table chat_sessions enable row level security;

create policy "public read projects"
  on projects for select using (true);
create policy "public read project_metrics"
  on project_metrics for select using (true);
create policy "public read demo_definitions"
  on demo_definitions for select using (true);
create policy "public read demo_seed_data"
  on demo_seed_data for select using (true);
create policy "public read visible testimonials"
  on testimonials for select using (visible);

create policy "public insert leads"
  on leads for insert with check (true);
create policy "public insert analytics_events"
  on analytics_events for insert with check (true);
