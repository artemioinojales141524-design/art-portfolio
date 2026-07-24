import type { Metadata } from "next";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { CtaBanner } from "@/components/site/cta-banner";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Art Inojales builds automation systems for home care and service agencies, using GoHighLevel, n8n, and Google Apps Script.",
};

const stack = [
  "GoHighLevel",
  "n8n",
  "Google Apps Script",
  "Google Sheets",
  "Cloudflare Workers",
  "Zapier / Make",
  "API integrations",
  "AI workflows",
];

const process = [
  {
    step: "1. Map the process",
    detail:
      "We walk through how the work happens today: who touches it, where it breaks, what it costs when it does.",
  },
  {
    step: "2. Automate the bottleneck",
    detail:
      "I build the smallest system that removes the worst pain first. Working software in days, not a six-month platform project.",
  },
  {
    step: "3. Harden and hand off",
    detail:
      "Error handling, edge cases, documentation, and a walkthrough so your team owns the system, not me.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      {/* Hero: glowing profile photo beside the intro */}
      <div className="grid items-center gap-8 sm:gap-12 md:grid-cols-[auto_1fr]">
        <div className="relative mx-auto h-52 w-52 shrink-0 sm:h-60 sm:w-60 md:mx-0">
          {/* Animated glow halo */}
          <div
            aria-hidden="true"
            className="animate-profile-glow absolute -inset-2 rounded-full bg-gradient-to-tr from-sky-500 via-cyan-400 to-blue-500 blur-2xl"
          />
          {/* Photo */}
          <div className="relative h-full w-full overflow-hidden rounded-full shadow-xl ring-4 ring-sky-400/30 dark:ring-sky-300/20">
            <Image
              src="/profile.jpg"
              alt={`${site.name}, GoHighLevel & automation specialist`}
              fill
              sizes="240px"
              priority
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            About me
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Hi, I&apos;m {site.name}.
          </h1>
          <div className="prose prose-neutral dark:prose-invert mt-4 max-w-none">
            <p>
              I build automation systems for home care and service agencies:
              the unglamorous, mission-critical plumbing that keeps caregivers
              compliant, inboxes triaged, and payroll accurate.
            </p>
            <p>
              I started as a virtual assistant doing this work manually. That
              matters: I automate processes I&apos;ve personally run, so I know
              where the edge cases hide: the caregiver whose certification
              expires mid-shift, the call-off email at 6 AM, the break that
              spans a timesheet boundary.
            </p>
            <p>
              Everything in this showroom is a working replica of a system
              running in a real agency today, rebuilt with fictional data so you
              can explore it freely.
            </p>
          </div>
        </div>
      </div>

      <h2 className="mt-12 text-xl font-semibold tracking-tight">Stack</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {stack.map((tech) => (
          <Badge key={tech} variant="secondary">
            {tech}
          </Badge>
        ))}
      </div>

      <h2 className="mt-12 text-xl font-semibold tracking-tight">
        How I work
      </h2>
      <div className="mt-4 space-y-4">
        {process.map((item) => (
          <div key={item.step} className="rounded-lg border p-4">
            <p className="font-medium">{item.step}</p>
            <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
          </div>
        ))}
      </div>

      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
