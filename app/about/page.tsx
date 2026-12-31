import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import look from "@/components/showcase/showcase.module.css";
import { CtaLink } from "@/components/site/cta-link";
import { ProblemPicker, type Problem } from "@/components/site/problem-picker";
import s from "@/components/site/profile.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Art Inojales builds automations for home care and service agencies with HighLevel, n8n and Google Apps Script, after years of doing the work by hand.",
};

const story = [
  {
    title: "BPO operations",
    text: "Close to four years. I moved from customer service into quality, team leadership and compliance.",
  },
  {
    title: "CRM operations",
    text: "I ran the CRM of a locksmith and garage service business with clients in Australia and New Zealand.",
  },
  {
    title: "Automation, today",
    text: "I build and look after the automations of a US home care staffing business.",
  },
];

const problems: Problem[] = [
  {
    name: "A call-off email at 6 AM",
    before: "Urgent emails sat unread for hours in a shared inbox while staff sorted everything by hand.",
    now: "Each email is read and routed within seconds. A call-off alerts the right coordinator.",
    href: "/work/ai-email-orchestrator",
  },
  {
    name: "A credential about to expire",
    before: "The compliance officer opened every caregiver, one by one, to check the dates.",
    now: "60 caregivers are on one screen, with a color for every date.",
    href: "/work/caregiver-compliance-dashboard",
  },
  {
    name: "Mistakes in payroll",
    before: "Hours were tracked by hand, so mistakes reached payroll.",
    now: "VAs punch in and out, and their hours turn into timesheets and paystubs.",
    href: "/work/va-time-tracker",
  },
  {
    name: "Support requests in an inbox",
    before: "Requests sat in a normal inbox with no ticket, no deadline and no clear owner.",
    now: "Each one becomes a ticket with a priority, a deadline and an alert to the team.",
    href: "/work/highlevel-help-desk",
  },
  {
    name: "Visitors who leave unseen",
    before: "A visitor with a quick question had no chat and no form, and could leave without anyone knowing.",
    now: "Four ways to get in touch. Each one saves the person in HighLevel and starts the right follow-up.",
    href: "/work/home-page-leads",
  },
  {
    name: "Résumés judged by hand",
    before: "Each résumé was opened and judged by hand against eight VA roles.",
    now: "More than 4,000 résumés are scored, each with a reason a recruiter can check.",
    href: "/work/resume-scoring-pipeline",
  },
  {
    name: "Too many steps per post",
    before: "Every social post needed an idea, words, a design, a fact check, an approval and a schedule.",
    now: "Ten AI employees do the work, and a person approves every post before it is scheduled.",
    href: "/work/spotlight-studio",
  },
];

const how = [
  {
    title: "Map the process",
    text: "Who touches it, where it breaks, and what it costs when it does.",
  },
  {
    title: "Fix the worst part first",
    text: "The smallest system that removes the biggest pain. Days, not months.",
  },
  {
    title: "Test it and hand it over",
    text: "Error handling, written steps and a walkthrough, so your team owns it.",
  },
];

const tools = [
  { name: "HighLevel", logo: "highlevel.webp" },
  { name: "n8n", logo: "n8n.svg" },
  { name: "Apps Script", logo: "apps-script.svg" },
  { name: "Google Sheets", logo: "google-sheets.svg" },
  { name: "Claude", logo: "claude.svg" },
  { name: "Cloudflare", logo: "cloudflare.svg" },
];

export default function AboutPage() {
  return (
    <div className={look.page}>
      <section className={look.forest}>
        <div className={`${look.in} ${s.hero}`}>
          <div>
            <h1>I automate work I used to do by hand</h1>
            <p>
              Hi, I’m Art Inojales. I started as a virtual assistant. Now I
              build automations for home care and service agencies.
            </p>
            <div className={look.acts}>
              <CtaLink className="h-12 rounded-[4px] px-5 text-[17px]">
                Book a call
              </CtaLink>
              <Link className={`${look.btn} ${look.ghost}`} href="/work">
                See my work
              </Link>
            </div>
          </div>
          <Image
            className={s.photo}
            src="/brand/art-cutout.webp"
            alt="Art Inojales"
            width={928}
            height={912}
            sizes="(max-width: 820px) 340px, 460px"
            preload
          />
        </div>
      </section>

      <section className={`${look.in} ${look.sec}`}>
        <h2>How I got here</h2>
        <ol className={s.path}>
          {story.map((x, i) => (
            <li key={x.title} className={i === story.length - 1 ? s.now : undefined}>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${look.in} ${look.sec}`}>
        <h2>Problems I’ve fixed</h2>
        <ProblemPicker problems={problems} />
      </section>

      <section className={look.butter}>
        <div className={`${look.in} ${look.sec} ${s.dark}`}>
          <h2>How I work</h2>
          <ol className={s.path}>
            {how.map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${look.in} ${look.sec}`}>
        <h2>Tools I use most</h2>
        <ul className={s.tools}>
          {tools.map((t) => (
            <li key={t.name}>
              <Image src={`/logos/${t.logo}`} alt="" width={28} height={28} unoptimized />
              {t.name}
            </li>
          ))}
        </ul>
      </section>

      <section className={look.forest}>
        <div className={`${look.in} ${look.sec} ${look.end}`}>
          <div>
            <h2>Bring me your messiest process</h2>
            <p>
              Book a 30-minute call. I’ll tell you exactly how I’d automate it.
            </p>
          </div>
          <CtaLink className="h-12 rounded-[4px] px-5 text-[17px]">
            Book a call
          </CtaLink>
        </div>
      </section>
    </div>
  );
}
