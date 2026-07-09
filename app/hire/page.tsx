import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaLink } from "@/components/site/cta-link";
import { gmailCompose, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Hire Art Inojales — CRM, Automation & AI Specialist" },
  description:
    "Hire Art Inojales — CRM, Automation & AI Specialist. 59 production GoHighLevel workflows, an AI email orchestrator, a compliance dashboard, and payroll automation, all running in a live home care operation.",
};

const bring = [
  {
    lead: "I ship working systems, not configurations.",
    body: "Every flagship on this site went from “manual process someone forgets” to “system that cannot forget” — scoped, built, hardened, and documented by me end to end.",
  },
  {
    lead: "I automate processes I’ve personally run.",
    body: "I started as a virtual assistant doing this work by hand. That’s why my builds survive contact with reality: the certification that expires mid-shift, the 6 AM call-off email, the break that spans a timesheet boundary.",
  },
  {
    lead: "I write it down.",
    body: "Every system ships with an SOP and a handoff walkthrough. Your team owns the system — not me.",
  },
  {
    lead: "I work outcome-first.",
    body: "Ask me about any workflow on this site and I’ll tell you the business problem before I tell you the trigger. That’s also how the whole showroom is written.",
  },
];

const proof = [
  {
    title: "Caregiver Compliance Dashboard",
    slug: "caregiver-compliance-dashboard",
    stack: "GoHighLevel · Apps Script · Google Sheets · Cloudflare Workers",
    body: "Five status tiers, recomputed daily. Zero surprise expirations since launch.",
  },
  {
    title: "AI Email Orchestrator",
    slug: "ai-email-orchestrator",
    stack: "n8n · Gmail · LLM classification",
    body: "Reads every inbound email, classifies intent, and routes it to the right coordinator or automated action in seconds. Built by analyzing and hand-classifying a real email backlog to design the routing rules.",
  },
  {
    title: "Employee Time Tracker & Payroll",
    slug: "va-time-tracker",
    stack: "Google Apps Script · Google Sheets",
    body: "Punch in/out web app with break logic and payroll-ready exports. Deployed and used daily by a distributed VA team.",
  },
];

const stack = [
  {
    label: "Core",
    value:
      "GoHighLevel (workflows, pipelines, Voice AI, white-label admin) · n8n · Google Apps Script · Google Sheets",
  },
  {
    label: "Supporting",
    value:
      "Cloudflare Workers · REST API integrations (incl. scheduling / home-care platforms) · Zapier / Make",
  },
  {
    label: "AI",
    value:
      "LLM-based classification & routing (production email triage), AI voice agents, prompt design",
  },
  {
    label: "Also comfortable with",
    value: "Next.js + Supabase for internal tools",
  },
];

const process = [
  {
    step: "1. Map the process",
    detail: "Who touches it, where it breaks, what it costs when it does.",
  },
  {
    step: "2. Automate the bottleneck",
    detail:
      "The smallest system that removes the worst pain first. Working software in days, not a six-month platform project.",
  },
  {
    step: "3. Harden and hand off",
    detail:
      "Error handling, edge cases, documentation, and a walkthrough so the team owns it.",
  },
];

const faq = [
  {
    q: "Location & hours",
    a: "Philippines (GMT+8). I currently support a US-based operation daily and am set up for substantial US-timezone overlap.",
  },
  {
    q: "Role types",
    a: "Full-time remote — CRM Specialist, Automation Specialist, GHL Specialist, AI Operations.",
  },
  {
    q: "Can I see a real build, not a replica?",
    a: "Yes — sanitized screenshots and SOPs are linked from each case study, and I’m happy to do a live screen-share walkthrough of production systems (client data redacted) in an interview.",
  },
  {
    q: "References",
    a: "Available on request.",
  },
];

export default function HirePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      {/* Hero */}
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          For hiring managers
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Hiring a CRM, Automation, or AI Specialist?
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          I&apos;m Art Inojales. I design, build, and maintain the automation
          layer of a home care staffing operation — 59 production GoHighLevel
          workflows, an AI email orchestrator, a compliance dashboard, and a
          payroll time tracker, all running in a live business today. This page
          is the short version for hiring managers. The rest of the site is the
          proof.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <CtaLink
            size="lg"
            href={site.linkedin}
            className="h-auto rounded-xl px-6 py-3 text-base"
          >
            View LinkedIn
          </CtaLink>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={
              <a
                href={gmailCompose("Hiring inquiry — Art Inojales")}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            className="h-auto rounded-xl px-6 py-3 text-base"
          >
            Email me
          </Button>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Opens Gmail compose — or write to{" "}
          <span className="font-medium text-foreground">{site.email}</span>
        </p>
      </header>

      {/* What I'd bring */}
      <section className="mt-16">
        <h2 className="text-xl font-semibold tracking-tight">
          What I&apos;d bring to your team
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {bring.map((b) => (
            <div key={b.lead} className="rounded-xl border p-5">
              <p className="font-semibold">{b.lead}</p>
              <p className="mt-2 text-sm text-muted-foreground">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Proof */}
      <section className="mt-16">
        <h2 className="text-xl font-semibold tracking-tight">
          Proof, in three clicks
        </h2>
        <div className="mt-4 space-y-4">
          {proof.map((p) => (
            <Link
              key={p.slug}
              href={`/work/${p.slug}`}
              className="group block rounded-xl border p-5 transition-colors hover:bg-muted/40"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold">{p.title}</p>
                  <p className="mt-0.5 text-xs uppercase tracking-wide text-muted-foreground">
                    {p.stack}
                  </p>
                </div>
                <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
              <span className="mt-3 inline-block text-sm font-medium text-primary">
                View the system →
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Plus 59 production GHL workflows across recruiting, compliance, lead
          nurture, and operations —{" "}
          <Link
            href="/workflows"
            className="font-medium text-primary hover:underline"
          >
            browse the full library →
          </Link>
        </p>
      </section>

      {/* Stack */}
      <section className="mt-16">
        <h2 className="text-xl font-semibold tracking-tight">Stack</h2>
        <dl className="mt-4 space-y-3">
          {stack.map((s) => (
            <div key={s.label} className="sm:flex sm:gap-4">
              <dt className="w-44 shrink-0 font-medium">{s.label}</dt>
              <dd className="text-muted-foreground">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* How I work */}
      <section className="mt-16">
        <h2 className="text-xl font-semibold tracking-tight">How I work</h2>
        <div className="mt-4 space-y-4">
          {process.map((item) => (
            <div key={item.step} className="rounded-lg border p-4">
              <p className="font-medium">{item.step}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Logistics FAQ */}
      <section className="mt-16">
        <h2 className="text-xl font-semibold tracking-tight">Logistics</h2>
        <dl className="mt-4 space-y-4">
          {faq.map((f) => (
            <div key={f.q}>
              <dt className="font-medium">{f.q}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Closing CTA */}
      <section className="mt-16 rounded-2xl border bg-muted/30 p-8 text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-balance">
          The fastest way to evaluate me is to break my work.
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
          Open any system in the showroom and drive it. Then let&apos;s talk.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={
              <a
                href={gmailCompose("Hiring inquiry — Art Inojales")}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            className="h-auto rounded-xl px-6 py-3 text-base"
          >
            Email me
          </Button>
          <CtaLink size="lg" className="h-auto rounded-xl px-6 py-3 text-base">
            Book an intro chat
          </CtaLink>
        </div>
      </section>
    </div>
  );
}
