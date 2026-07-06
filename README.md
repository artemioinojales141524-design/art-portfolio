# Automation Showroom

Interactive web app showcasing real automation systems (GoHighLevel, n8n,
Google Apps Script) rebuilt as sanitized, self-contained demos. Built with
Next.js 16, TypeScript, Tailwind v4, shadcn/ui, React Flow, and Recharts.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # runs the confidentiality gate first (prebuild)
```

The site is **fully functional without Supabase** — demos run from bundled
JSON seeds in `data/seeds/`, and the lead form falls back to a mailto link.

## Structure

- `content/work/*.mdx` — case studies. Adding one is a single file; the
  frontmatter schema is in `lib/projects.ts`.
- `components/demos/` — the three interactive demos plus the
  `WorkflowCanvas` replay engine (`lib/demo-types.ts` defines the
  definition JSON shape).
- `data/seeds/` — fictional demo data. Caregiver cert dates are stored as
  day-offsets so status buckets never drift.
- `supabase/schema.sql` — full schema + RLS. Run it in the Supabase SQL
  editor, then fill `.env.local` (see keys below).
- `scripts/confidentiality-check.mjs` — scans every file for real client
  identifiers; wired into `prebuild`, so a leak fails the build.

## Environment variables (`.env.local`)

| Key | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only; used by server actions |
| `RESEND_API_KEY` | Optional — email notification on new leads |
| `LEAD_NOTIFY_EMAIL` | Optional — where lead notifications go |

## Deploy (Vercel)

1. Push this repo to GitHub and import it in Vercel.
2. Add the environment variables above in Vercel project settings.
3. Point the custom domain (e.g. `showroom.artthevaspecialist.space`) at the
   Vercel project and update `site.url` in `lib/site.ts` if it differs.
4. Run Lighthouse (mobile) on `/` and one case study — target ≥ 90.

## Before launch — placeholders to fill

- **Metrics**: case study frontmatter uses `[METRIC]` placeholders (rendered
  as "—"). Replace with real outcome numbers — never invented ones.
- **Booking URL**: `site.bookingUrl` in `lib/site.ts` (Cal.com/Calendly).
- **Testimonials**: `components/site/testimonials.tsx` placeholder slots.
- **Demo videos**: `videoUrl` frontmatter per case study (record against the
  sanitized demos, not real client systems).
