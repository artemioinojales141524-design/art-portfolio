import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import look from "@/components/showcase/showcase.module.css";
import { CtaLink } from "@/components/site/cta-link";
import s from "@/components/site/profile.module.css";
import { SideNav } from "@/components/site/side-nav";
import { gmailCompose, site } from "@/lib/site";
import { getWorkflows } from "@/lib/workflows";

const workflows = getWorkflows().length;

export const metadata: Metadata = {
  title: { absolute: "Hire Art Inojales - CRM, Automation & AI Specialist" },
  description: `Hire Art Inojales, a CRM, automation and AI specialist. ${workflows} workflows, an AI email orchestrator, a compliance dashboard and a payroll time tracker, with case studies you can check.`,
};

const sections = [
  { id: "proof", label: "Proof" },
  { id: "skills", label: "What I can do" },
  { id: "how", label: "How I work" },
  { id: "questions", label: "Questions" },
];

const glance = [
  ["Looking for", "Full-time remote work"],
  ["Roles", "CRM, automation, HighLevel or AI operations"],
  ["Based in", "Philippines (GMT+8)"],
  ["Hours", "Large overlap with US hours"],
];

const proof = [
  { value: String(workflows), text: "workflows, almost all in HighLevel", href: "/workflows" },
  { value: "4,000+", text: "résumés scored against eight VA roles", href: "/work/resume-scoring-pipeline" },
  { value: "699", text: "real emails studied before building the email sorter", href: "/work/ai-email-orchestrator" },
  { value: "60", text: "caregivers tracked on one compliance screen", href: "/work/caregiver-compliance-dashboard" },
  { value: "20", text: "active VAs on one time tracker and payroll", href: "/work/va-time-tracker" },
  { value: "10", text: "AI employees planning social posts, with a person approving each one", href: "/work/spotlight-studio" },
];

const skills = [
  ["HighLevel", "Workflows, pipelines, help desk, AI calls and white-label accounts."],
  ["Automation", "n8n, Google Apps Script, Google Sheets, Zapier, Make and API connections."],
  ["AI", "Reading and sorting emails, résumés and messages. AI voice agents and prompts."],
  ["Web apps", "Internal tools with JavaScript, Next.js, Supabase and Cloudflare Workers."],
];

const how = [
  ["Map the process", "Who touches it, where it breaks, and what it costs when it does."],
  ["Fix the worst part first", "The smallest system that removes the biggest pain. Days, not months."],
  ["Test it and hand it over", "Error handling, written steps and a walkthrough, so the team owns it."],
];

const questions = [
  ["Do you work with a US team now?", "Yes. I support a US-based business every day, and I can overlap most US hours."],
  ["Can I see the real systems?", "Yes. I can share my screen in an interview, with client data hidden."],
  ["Have you done this work yourself?", "Yes. I started as a virtual assistant, so I automate work I’ve done by hand."],
  ["Do you have references?", "Yes, on request."],
];

const email = gmailCompose("Hiring inquiry - Art Inojales");

function Facts({ rows }: { rows: string[][] }) {
  return (
    <dl className={s.facts}>
      {rows.map(([name, text]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

function Actions() {
  return (
    <div className={look.acts}>
      <a className={look.btn} href={email} target="_blank" rel="noopener noreferrer">
        Email me
      </a>
      <a
        className={`${look.btn} ${look.ghost}`}
        href={site.linkedin}
        target="_blank"
        rel="noopener noreferrer"
      >
        View LinkedIn
      </a>
    </div>
  );
}

export default function HirePage() {
  return (
    <div className={look.page}>
      <section className={look.forest}>
        <div className={`${look.in} ${s.hero}`}>
          <div>
            <h1>Hiring for HighLevel, automation or AI?</h1>
            <p>
              I’m Art Inojales. I build and look after the automations of a US
              home care staffing business.
            </p>
            <Actions />
          </div>
          <dl className={s.glance}>
            {glance.map(([name, text]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className={`${look.in} ${look.sec}`}>
        <div className={`${s.pick} ${s.side}`}>
          <SideNav items={sections} />
          <div>
            <section id="proof" className={s.block}>
              <h2>Proof you can check</h2>
              <ul className={s.proof}>
                {proof.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href}>
                      <b>{p.value}</b>
                      <span>{p.text}</span>
                      <ArrowRight aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
            <section id="skills" className={s.block}>
              <h2>What I can do for your team</h2>
              <Facts rows={skills} />
            </section>
            <section id="how" className={s.block}>
              <h2>How I work</h2>
              <ol className={s.path}>
                {how.map(([title, text]) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>
            </section>
            <section id="questions" className={s.block}>
              <h2>Questions you may have</h2>
              <Facts rows={questions} />
            </section>
          </div>
        </div>
      </div>

      <section className={look.forest}>
        <div className={`${look.in} ${look.sec} ${look.end}`}>
          <div>
            <h2>Open my work and try it</h2>
            <p>
              Then let’s talk. You can also write to{" "}
              <span className="font-semibold break-words">{site.email}</span>
            </p>
          </div>
          <CtaLink className="h-12 rounded-[4px] px-5 text-[17px]">
            Book an intro chat
          </CtaLink>
        </div>
      </section>
    </div>
  );
}
