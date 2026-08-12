import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CtaBanner } from "@/components/site/cta-banner";

export const metadata: Metadata = {
  title: "Recruitment Talent Pool",
  description:
    "An internal hiring tool that turns 2,800 unsorted résumés into a searchable, scored talent pool. Paste a job description and it reads the requirements and builds the shortlist. Private, built for a US home care staffing company.",
};

const stack = [
  "Vanilla JavaScript",
  "Python data pipeline",
  "Cloudflare Workers + KV",
  "LLM job-description parsing",
  "Workflow automation",
  "Security-hardened",
];

export default function TalentPoolPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      {/* Back to the Web Apps listing */}
      <Link
        href="/apps"
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to Web Apps
      </Link>

      <header>
        <p className="text-sm font-medium text-muted-foreground">
          Private internal tool for a US home care staffing company
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
          Recruitment Talent Pool
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          An internal hiring tool that turns every résumé a home care agency has
          ever received into a searchable, scored talent pool.
        </p>
      </header>

      {/* Demo screenshot. Synthetic data only; the live app is never shown. */}
      <figure className="mt-8">
        <div className="overflow-hidden rounded-xl border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/work/recruitment-talent-pool-demo.png"
            alt="The Talent Pool interface after a pasted job description set its requirement filters and ranked the shortlist by fit."
            className="h-auto w-full"
            loading="lazy"
          />
        </div>
        <figcaption className="mt-2 text-center text-sm text-muted-foreground">
          Shown on a synthetic demo build generated from the same template as the
          production app. A pasted job description has set five requirement
          filters, and the shortlist is ranked by fit. Every person shown is
          invented.
        </figcaption>
      </figure>

      {/* Problem + the 634 story */}
      <div className="prose prose-neutral mt-10 max-w-none dark:prose-invert">
        <h2>The problem</h2>
        <p>
          Recruiters had a folder of PDF résumés and a spreadsheet. Finding
          &ldquo;someone who can own a scheduling calendar and has real clinical
          exposure&rdquo; meant opening files one at a time, and every new job
          posting started that search from zero. What anyone knew about a
          candidate lived in whoever happened to remember it.
        </p>

        <h2>The search that returned the wrong 634 people</h2>
        <p>
          The first version matched a pasted job description by keywords. A
          posting for an outbound sales role described someone who would speak
          with &ldquo;business owners, executives, HR and finance decision
          makers&rdquo;. The word HR appeared, so the tool set a minimum HR
          competency and cut the shortlist to 634 people.
        </p>
        <p>
          But HR was who the candidate would be calling, not a skill the
          candidate needed. Every one of those 634 results had been filtered on a
          misreading, and nothing about the result showed it. It simply looked
          like a confident answer.
        </p>
        <p>
          The fix was to stop matching words and start reading the posting as a
          specification: what does an applicant actually have to be able to do
          already. Read that way, the same posting returned 1,213 people, nearly
          twice as many, and the right ones.
        </p>
        <blockquote>
          <p>
            Ranking by keywords is fine. Gating by keywords is not. A wrong
            ranking term moves someone a few places down a list. A wrong gate
            removes hundreds of people silently, and nobody ever finds out.
          </p>
        </blockquote>
        <p>
          That distinction now runs through the whole tool. A pasted description
          decides two separate things through two separate mechanisms: what is
          required, which controls who appears at all, and what the wording merely
          suggests, which only controls the order.
        </p>
      </div>

      {/* Before / after graphic for the 634 story */}
      <div className="mt-8 rounded-2xl border p-6">
        <p className="text-sm font-medium text-muted-foreground">
          Same job description, two ways of reading it
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border bg-muted/40 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Gated by keywords
            </p>
            <p className="mt-2 text-4xl font-semibold tabular-nums text-muted-foreground">
              634
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Cut down because the word &ldquo;HR&rdquo; appeared in the posting.
              HR was who the candidate would phone, not a skill they needed.
              Hundreds of the right people were removed silently.
            </p>
          </div>
          <div className="rounded-xl border border-primary/40 bg-primary/5 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              Read as requirements
            </p>
            <p className="mt-2 text-4xl font-semibold tabular-nums text-primary">
              1,213
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Filtered on what an applicant must already be able to do. Nearly
              twice as many people, and the right ones.
            </p>
          </div>
        </div>
      </div>

      {/* Technical highlights + honest limitations */}
      <div className="prose prose-neutral mt-10 max-w-none dark:prose-invert">
        <h2>How it holds up</h2>

        <h3>Reading a job description as a specification</h3>
        <p>
          The posting goes to a language model that returns a minimum required
          score per competency, plus a plain sentence explaining what it
          concluded. Every answer is validated before it is trusted: scores are
          clamped to the valid range, competencies it invents are dropped, and a
          reply that tries to require all eight at once is rejected outright,
          because a shortlist gated on everything returns nobody. If the model is
          slow or unreachable, the tool falls back to its own local matching and
          says so in one quiet line, so the search button always returns
          something.
        </p>

        <h3>It says what it cannot do</h3>
        <p>
          The rubric scores eight competencies, and sales is not one of them.
          When a posting needs cold calling, the tool sets the filters it can
          defend, then states plainly that it cannot filter for the sales
          experience the role needs. Surfacing that gap is what makes the rest of
          the answer trustworthy.
        </p>

        <h3>Security you do not usually see in an internal tool</h3>
        <p>
          It holds names, phone numbers and email addresses for around 2,800 real
          applicants, so it is built like it. The page sits behind a token gate,
          embedding is limited to specific parent domains, applicant data is never
          cached, and the CSV export neutralises spreadsheet formula injection,
          because a cell that begins with an equals sign runs as a formula in
          Excel and that text comes from applicant résumés.
        </p>

        <h3>Fast, with no framework</h3>
        <p>
          The whole application is one self-contained HTML file, with no React and
          no build step. Ranking 2,880 candidates against a pasted posting takes
          about 120 milliseconds, because the search index is built quietly after
          the page loads and each candidate is scanned once rather than once per
          search term.
        </p>

        <h2>What it deliberately is not</h2>
        <ul>
          <li>
            Intake is still manual. Résumés are processed in batches on request,
            not continuously. A design to automate that exists and is not built
            yet.
          </li>
          <li>
            The page loads every record at once. That is fine at the current size
            and will need rethinking as the pool grows.
          </li>
          <li>
            It does not make hiring decisions. It scores demonstrated competencies
            and lets a recruiter filter on them, and roles that need something
            outside the eight competencies are surfaced to the recruiter rather
            than guessed at.
          </li>
        </ul>
      </div>

      {/* Stack + availability */}
      <div className="mt-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Stack
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {stack.map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Vanilla JavaScript, a Python data pipeline, Cloudflare Workers and KV,
          and workflow automation for email and language-model calls, embedded as
          a widget inside the client&rsquo;s existing dashboard.
        </p>
        <p className="mt-4 text-sm italic text-muted-foreground">
          This is a private internal tool, so there is no public link and no live
          demo. Every screen shown here is generated from synthetic data. Details
          available on request.
        </p>
      </div>

      <div className="mt-16">
        <CtaBanner />
      </div>
    </article>
  );
}
