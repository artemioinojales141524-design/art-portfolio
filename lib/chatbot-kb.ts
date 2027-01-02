import { site } from "@/lib/site";

/**
 * Curated knowledge base for the site assistant.
 *
 * Every answer is grounded in content that already exists on this site. The
 * matcher is deliberately deterministic rather than a language model: it costs
 * nothing to run, cannot be abused to burn credits, and most importantly it
 * cannot invent a metric or a client name. When nothing matches confidently it
 * says so and hands the visitor to the booking link.
 *
 * House rules baked into the copy: never name the home care employer, never
 * invent numbers, and no em dashes.
 */

export interface KbLink {
  label: string;
  href: string;
  /** External links open in a new tab. */
  external?: boolean;
}

export interface KbIntent {
  id: string;
  /** Lowercase keywords and phrases. Multi word phrases score higher. */
  patterns: string[];
  answer: string;
  links?: KbLink[];
  /** Follow up questions offered as tappable chips. */
  chips?: string[];
}

/** Shown when the panel first opens. */
export const GREETING =
  "Hi, I am Art's assistant. I can answer questions about his automation work, the systems in this showroom, his stack, and how to work with him. What brings you here today?";

export const STARTER_CHIPS = [
  "What does Art do?",
  "Show me his best work",
  "Is he available for hire?",
  "What tools does he use?",
];

const BOOK: KbLink = {
  label: "Book a 30 minute call",
  href: site.bookingUrl,
  external: true,
};

export const KB_INTENTS: KbIntent[] = [
  {
    id: "greeting",
    patterns: [
      "hi",
      "hello",
      "hey",
      "good morning",
      "good afternoon",
      "good evening",
      "howdy",
      "kumusta",
    ],
    answer:
      "Hello, good to have you here. Ask me anything about Art's automation work, the live systems in this showroom, or how to hire him.",
    chips: STARTER_CHIPS,
  },
  {
    id: "services",
    patterns: [
      "what does art do",
      "what do you do",
      "services",
      "specialize",
      "specialise",
      "offer",
      "help me with",
      "what can he do",
      "about art",
      "who is art",
      "tell me about art",
      "what is his job",
    ],
    answer:
      "Art is a CRM, Automation and AI Specialist. He builds the automation layer that operations teams run on: GoHighLevel workflows, n8n pipelines, AI email routing, compliance dashboards, and payroll tooling. Most of his work is for home care and service agencies, and every system ships with an SOP and a handoff walkthrough so your team owns it.",
    links: [
      { label: "About Art", href: "/about" },
      { label: "See the case studies", href: "/work" },
    ],
    chips: ["Show me his best work", "What tools does he use?", "How does he work?"],
  },
  {
    id: "differentiator",
    patterns: [
      "why art",
      "why should",
      "what makes him different",
      "different",
      "stand out",
      "better than",
      "unique",
      "edge",
    ],
    answer:
      "He started as a virtual assistant doing this work by hand, so he automates processes he has personally run. That is why his builds survive contact with reality: the certification that expires mid shift, the call off email at 6 AM, the break that spans a timesheet boundary. He also ships working systems rather than configurations, and writes everything down.",
    links: [{ label: "Why hire Art", href: "/hire" }],
    chips: ["Show me his best work", "How does he work?"],
  },
  {
    id: "experience",
    patterns: [
      "experience",
      "how long",
      "years",
      "background",
      "career",
      "history",
      "worked",
      "resume",
      "cv",
      "qualifications",
    ],
    answer:
      "Art has 5+ years across CRM operations and workflow automation. Today he designs, builds and maintains the entire automation layer of a US based home care staffing operation, including most of the 67 workflows on this site. Before that he ran CRM operations for a locksmith and garage service business serving AU and NZ clients, and spent close to four years in BPO operations moving from customer service into quality, team leadership and compliance.",
    links: [
      { label: "The hiring manager version", href: "/hire" },
      { label: "LinkedIn", href: site.linkedin, external: true },
    ],
    chips: ["Is he available for hire?", "Show me his best work"],
  },
  {
    id: "casestudies",
    patterns: [
      "best work",
      "case study",
      "case studies",
      "portfolio",
      "projects",
      "examples",
      "show me",
      "proof",
      "samples",
      "work samples",
      "demo",
      "demos",
      "interactive",
      "try it",
    ],
    answer:
      "There are four flagship systems, each with a live interactive demo you can drive yourself: the Caregiver Compliance Dashboard, the AI Email Orchestrator, the Time Tracker and Payroll system, and Resume Scoring. The demos use fictional data, and the logic is the real thing.",
    links: [{ label: "Browse all case studies", href: "/work" }],
    chips: [
      "Tell me about the compliance dashboard",
      "Tell me about the email orchestrator",
      "Tell me about the resume scoring",
    ],
  },
  {
    id: "compliance",
    patterns: [
      "compliance",
      "dashboard",
      "caregiver",
      "certification",
      "credential",
      "expiration",
      "expiring",
      "cpr",
    ],
    answer:
      "The Compliance Dashboard lives inside HighLevel and shows 60 caregivers on one screen. Each caregiver has 5 required credentials, and the worst one sets the status: Compliant, Expiring in 30, 7 or 3 days, or Non Compliant. n8n copies the dates to a Google Sheet and builds the page. It is live in 4 HighLevel accounts, and Art estimates it saves the compliance officer about 10 hours a week.",
    links: [
      { label: "Read the case study", href: "/work/caregiver-compliance-dashboard" },
      { label: "Try the live demo", href: "/demos/compliance-dashboard" },
    ],
    chips: ["What is the stack behind it?", "Show me another system"],
  },
  {
    id: "email",
    patterns: [
      "email orchestrator",
      "email",
      "inbox",
      "triage",
      "routing",
      "classify",
      "gmail",
      "orchestrator",
    ],
    answer:
      "The AI Email Orchestrator reads every inbound email, classifies the intent, and routes it to the right person or automated action before anyone opens the inbox. Call offs alert the on call coordinator instantly, applications flow into the recruitment pipeline, and billing goes to the bookkeeper. Anything it cannot classify confidently goes to a human review queue rather than being guessed at. Art studied 699 real emails before he built it, and emails are now sorted in seconds instead of hours.",
    links: [
      { label: "Read the case study", href: "/work/ai-email-orchestrator" },
      { label: "Try the live demo", href: "/demos/email-orchestrator" },
    ],
    chips: ["Tell me about the compliance dashboard", "What tools does he use?"],
  },
  {
    id: "timetracker",
    patterns: [
      "time tracker",
      "timetracker",
      "payroll",
      "timesheet",
      "punch",
      "attendance",
      "break",
    ],
    answer:
      "The Time Tracker and Payroll system takes 20 VAs from the first punch to the paystub. They punch in and out on one page, and each punch saves in under 3 seconds. Every night the hours are added up, and 3 reminder emails ask VAs to check them before the deadline. Overtime and time off are approved by email in one click, and paystub PDFs are emailed and filed on payday. A person in payroll still checks the punches and fixes mistakes.",
    links: [
      { label: "Read the case study", href: "/work/va-time-tracker" },
      { label: "Try the live demo", href: "/demos/time-tracker" },
    ],
    chips: ["Show me another system", "What tools does he use?"],
  },
  {
    id: "resumescoring",
    patterns: [
      "resume scoring",
      "resume screening",
      "screening",
      "screen",
      "shortlisting",
      "scoring",
      "applicant",
      "candidate",
      "recruiting",
      "recruitment",
      "hiring pipeline",
      "rubric",
    ],
    answer:
      "The Resume Scoring system reads every resume, whether it is a PDF, a Word file or a scan, and scores it 0 to 3 on eight virtual assistant roles, with a written reason for each score. More than 4,000 resumes have been scored, 988 of them automatically since September 2026, at about 8 cents each. Recruiters paste a job description to get a ranked shortlist, and they decide who to invite. The rule behind it: score the skill, not the industry.",
    links: [
      { label: "Read the case study", href: "/work/resume-scoring-pipeline" },
      { label: "Try the live demo", href: "/demos/resume-scoring" },
    ],
    chips: ["Tell me about the Talent Pool app", "Show me another system"],
  },
  {
    id: "talentpool",
    patterns: [
      "talent pool",
      "talentpool",
      "internal tool",
      "searchable",
      "shortlist",
    ],
    answer:
      "The Recruitment Talent Pool turns roughly 2,800 unsorted resumes into a searchable, scored talent pool. Paste a job description and it reads the requirements, sets the filters itself, and builds the shortlist. The story worth reading is how an early keyword version silently returned the wrong 634 people, and what changed to make it return the right 1,213. It is a private internal tool, so there is no public launch, but the write up is on the site.",
    links: [{ label: "See how it works", href: "/apps/recruitment-talent-pool" }],
    chips: ["Show me the other web apps", "Tell me about the resume scoring"],
  },
  {
    id: "webapps",
    patterns: [
      "web app",
      "web apps",
      "apps",
      "application",
      "software",
      "built from scratch",
      "code",
      "coding",
      "developer",
    ],
    answer:
      "Beyond CRM automation Art builds full applications from scratch, no platform and no builder. The showroom has ClinicFlow, a multi tenant clinic management SaaS, MidasBoard, which turns any spreadsheet into an instant dashboard, Poultry POS, a full point of sale and inventory system, Automation OS, his portfolio rebuilt as a desktop operating system, and the private Recruitment Talent Pool. Most of them you can launch and drive right now.",
    links: [{ label: "Browse the web apps", href: "/apps" }],
    chips: ["Tell me about ClinicFlow", "Tell me about the Talent Pool app"],
  },
  {
    id: "clinicflow",
    patterns: ["clinicflow", "clinic", "saas", "multi tenant", "patient", "medical records"],
    answer:
      "ClinicFlow is a multi tenant clinic management SaaS with patient records, staff and public self booking, a patient pipeline, invoicing with payment verification, clinical documents and audit logging. It is built with real row level security and private document storage, designed for PH Data Privacy Act and HIPAA style handling. The demo on the apps page opens with no login and runs in your browser with made-up data, including the public booking page.",
    links: [{ label: "Open the web apps page", href: "/apps" }],
    chips: ["Show me the other web apps", "What tools does he use?"],
  },
  {
    id: "workflows",
    patterns: [
      "workflow",
      "workflows",
      "gohighlevel",
      "ghl",
      "high level",
      "67",
      "automations",
      "pipelines",
    ],
    answer:
      "Art built 67 workflows, almost all in HighLevel, across recruiting pipelines, caregiver compliance, lead nurture and daily operations. The full library is on the site and you can open each one to watch its steps, generalized so you can see the pattern without any client data.",
    links: [{ label: "Browse the workflow library", href: "/workflows" }],
    chips: ["What tools does he use?", "Show me his best work"],
  },
  {
    id: "stack",
    patterns: [
      "tools",
      "tech stack",
      "stack",
      "technologies",
      "platforms",
      "software does he use",
      "n8n",
      "apps script",
      "zapier",
      "make",
      "cloudflare",
      "supabase",
      "next.js",
      "nextjs",
    ],
    answer:
      "Core: GoHighLevel including workflows, pipelines, Voice AI and white label admin, plus n8n, Google Apps Script and Google Sheets. Supporting: Cloudflare Workers, REST API integrations including scheduling and home care platforms, and Zapier or Make. AI: LLM based classification and routing running in production, AI voice agents and prompt design. He is also comfortable with Next.js and Supabase for internal tools, and this site is one of those builds.",
    links: [{ label: "Full stack breakdown", href: "/hire" }],
    chips: ["Show me his best work", "Is he available for hire?"],
  },
  {
    id: "ai",
    patterns: [
      "ai",
      "artificial intelligence",
      "llm",
      "gpt",
      "claude",
      "machine learning",
      "chatbot",
      "voice ai",
      "prompt",
    ],
    answer:
      "Yes, AI is in production in his work, not just experiments. He runs LLM based classification and routing for live email triage, built a resume scoring system that gives a written reason for every score, and works with GoHighLevel Voice AI agents and prompt design. The rule he applies is that AI decides, but a human sees the reasoning, so anything low confidence goes to a review queue rather than being guessed at.",
    links: [
      { label: "AI email routing", href: "/work/ai-email-orchestrator" },
      { label: "AI resume scoring", href: "/work/resume-scoring-pipeline" },
    ],
    chips: ["What tools does he use?", "Show me his best work"],
  },
  {
    id: "process",
    patterns: [
      "how does he work",
      "how do you work",
      "process",
      "approach",
      "methodology",
      "steps",
      "get started",
      "onboarding",
      "how long does it take",
      "timeline",
    ],
    answer:
      "Three steps. First, map the process: who touches it, where it breaks, and what it costs when it does. Second, automate the bottleneck by building the smallest system that removes the worst pain first, which means working software in days rather than a six month platform project. Third, harden and hand off with error handling, edge cases, documentation and a walkthrough, so your team owns the system rather than depending on him.",
    links: [{ label: "More on how Art works", href: "/about" }],
    chips: ["What would this cost?", "Is he available for hire?"],
  },
  {
    id: "pricing",
    patterns: [
      "price",
      "pricing",
      "rate",
      "rates",
      "cost",
      "how much",
      "charge",
      "budget",
      "salary",
      "fee",
      "quote",
      "expensive",
    ],
    answer:
      "Rates depend on the scope, so Art prefers to quote against a real process rather than a generic package. The fastest way to find out is a 30 minute call: bring your messiest process and he will tell you exactly how he would automate it, and whether it is even worth automating. Grab a time on his calendar and he will come back to you with specifics.",
    links: [BOOK],
    chips: ["Is he available for hire?", "How does he work?"],
  },
  {
    id: "availability",
    patterns: [
      "available",
      "availability",
      "hire",
      "hiring",
      "job",
      "full time",
      "part time",
      "freelance",
      "contract",
      "open to work",
      "role",
      "position",
      "start",
    ],
    answer:
      "Yes, Art is open to full time remote roles such as CRM Specialist, Automation Specialist, GoHighLevel Specialist or AI Operations, and he takes on project work too. He is based in the Philippines on GMT+8, currently supports a US based operation daily, and is set up for substantial US timezone overlap.",
    links: [BOOK, { label: "The hiring manager page", href: "/hire" }],
    chips: ["What would this cost?", "Where is he based?"],
  },
  {
    id: "location",
    patterns: [
      "where",
      "located",
      "location",
      "based",
      "timezone",
      "time zone",
      "hours",
      "philippines",
      "remote",
      "overlap",
      "country",
    ],
    answer:
      "Art is based in the Philippines on GMT+8 and works remotely for US, AU and NZ clients. He currently supports a US based operation daily and is set up for substantial US timezone overlap, so morning US hours are covered.",
    links: [{ label: "Logistics and details", href: "/hire" }],
    chips: ["Is he available for hire?", "How can I contact him?"],
  },
  {
    id: "results",
    patterns: [
      "results",
      "metrics",
      "roi",
      "outcome",
      "outcomes",
      "impact",
      "savings",
      "numbers",
      "measurable",
    ],
    answer:
      "The numbers from the systems in this showroom: 60 caregivers tracked on one compliance dashboard, saving about 10 hours a week by his own estimate, 699 real emails studied before building the email orchestrator, which sorts emails in seconds, 20 active VAs on the time tracker and payroll system, and more than 4,000 resumes scored at about 8 cents each. Each of those has a case study with the details.",
    links: [{ label: "See the case studies", href: "/work" }],
    chips: ["Show me his best work", "Is he available for hire?"],
  },
  {
    id: "realsystems",
    patterns: [
      "real system",
      "real build",
      "screenshots",
      "screenshot",
      "live system",
      "production",
      "sop",
      "documentation",
      "walkthrough",
      "demo real",
    ],
    answer:
      "Every demo on this site is a working replica rebuilt with fictional data, because the production systems hold real client and applicant data. Sanitized screenshots and SOPs are linked from the case studies, and Art is happy to do a live screen share walkthrough of the production systems with client data redacted during an interview.",
    links: [{ label: "Case studies with SOPs", href: "/work" }],
    chips: ["Is he available for hire?", "How can I contact him?"],
  },
  {
    id: "references",
    patterns: ["reference", "references", "testimonial", "testimonials", "recommendation", "vouch"],
    answer:
      "References are available on request. The quickest way to arrange them is to book a short call with Art, or send him a message from the contact page.",
    links: [BOOK],
    chips: ["Is he available for hire?", "How can I contact him?"],
  },
  {
    id: "contact",
    patterns: [
      "contact",
      "reach",
      "get in touch",
      "book",
      "booking",
      "call",
      "meeting",
      "schedule",
      "talk to art",
      "speak",
      "linkedin",
      "connect",
      "email you",
      "email him",
      "email art",
      "email address",
      "your email",
      "hire him directly",
    ],
    answer:
      "The fastest way is to book a 30 minute call straight into his calendar. You can also send a message from the contact page or reach him on LinkedIn, and he replies within one business day.",
    links: [
      BOOK,
      { label: "Contact page", href: "/contact" },
      { label: "LinkedIn", href: site.linkedin, external: true },
    ],
    chips: ["Is he available for hire?", "What would this cost?"],
  },
  {
    id: "homecare",
    patterns: [
      "home care",
      "homecare",
      "agency",
      "staffing",
      "caregivers",
      "industry",
      "healthcare",
      "clients",
      "who does he work for",
    ],
    answer:
      "Most of his automation work is for home care and service agencies, which is why the showroom is full of compliance, scheduling, recruiting and payroll systems. He works under confidentiality, so client names are kept private and every demo here uses fictional data. The systems themselves transfer well to any operations heavy business.",
    links: [{ label: "See the case studies", href: "/work" }],
    chips: ["Show me his best work", "Is he available for hire?"],
  },
  {
    id: "thanks",
    patterns: ["thanks", "thank you", "thankyou", "appreciate", "cheers", "salamat"],
    answer:
      "Happy to help. If you want Art to look at your process directly, grab a time on his calendar and he will take it from there.",
    links: [BOOK],
    chips: ["Is he available for hire?", "How can I contact him?"],
  },
  {
    id: "fallback",
    patterns: [],
    answer:
      "I do not have a confident answer for that one, and I would rather point you to Art than guess. He can answer it directly on a short call, or you can message him from the contact page. In the meantime here are the areas I know well.",
    links: [BOOK, { label: "Contact page", href: "/contact" }],
    chips: STARTER_CHIPS,
  },
];

const FALLBACK = KB_INTENTS.find((i) => i.id === "fallback")!;

/** Words too common to carry meaning in a match. */
const STOPWORDS = new Set([
  "the", "and", "for", "you", "your", "are", "can", "does", "did", "with", "that",
  "this", "have", "has", "was", "were", "what", "who", "how", "why", "when", "which",
  "his", "her", "him", "she", "they", "them", "about", "from", "into", "out", "any",
  "all", "some", "just", "like", "get", "got", "would", "could", "should", "will",
  "there", "here", "one", "two", "not", "but", "our", "its", "it's", "your", "yours",
  "tell", "know", "want", "need", "please",
]);

/** Crude singulariser so "rates", "tools" and "applicants" match their stems. */
function singular(word: string): string {
  return word.length > 3 && word.endsWith("s") && !word.endsWith("ss")
    ? word.slice(0, -1)
    : word;
}

function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9+.\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Scores every intent and returns the best one, or the fallback when nothing
 * clears the confidence threshold. Multi word phrases are worth more than
 * single keywords, so "email orchestrator" beats a stray mention of "email".
 */
export function findAnswer(query: string): KbIntent {
  const q = normalize(query);
  if (!q) return FALLBACK;

  const tokens = new Set<string>();
  for (const t of q.split(" ")) {
    if (t.length < 2 || STOPWORDS.has(t)) continue;
    tokens.add(t);
    tokens.add(singular(t));
  }

  let best: KbIntent | null = null;
  let bestScore = 0;

  for (const intent of KB_INTENTS) {
    if (intent.id === "fallback") continue;
    let score = 0;
    for (const pattern of intent.patterns) {
      const p = normalize(pattern);
      if (!p) continue;
      if (p.includes(" ")) {
        if (q.includes(p)) score += 4;
      } else if (tokens.has(p) || tokens.has(singular(p))) {
        score += 1.5;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = intent;
    }
  }

  return bestScore >= 1.5 && best ? best : FALLBACK;
}

export function isFallback(intent: KbIntent): boolean {
  return intent.id === "fallback";
}
