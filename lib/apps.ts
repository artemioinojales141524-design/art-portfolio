export interface WebApp {
  name: string;
  href: string;
  /** true (default) opens href in a new tab ("Launch app"); false links to an
   *  internal detail page ("See how it works") for apps with no public launch. */
  external?: boolean;
  tagline: string;
  /** One short line, and a shorter name, for the home page list. */
  short: string;
  shortName?: string;
  body: string;
  /** Omitted for apps a visitor cannot drive themselves (e.g. private tools). */
  tryThis?: string;
  /** Small note shown in place of a launch, e.g. "Private, available on request". */
  note?: string;
  stack: string[];
  credentials?: { email: string; password: string };
}

/** Standalone web apps. Launchable ones open in a new tab; a private one links
 *  to its own detail page instead. */
export const webApps: WebApp[] = [
  {
    name: "Recruitment Talent Pool",
    short: "2,800 résumés you can search and score",
    href: "/apps/recruitment-talent-pool",
    external: false,
    tagline:
      "An internal hiring tool that turns 2,800 unsorted résumés into a searchable, scored talent pool.",
    body: "Paste a job description and it reads the requirements, sets the filters itself, and builds the shortlist. Recruiters can invite one candidate or a hundred in a single action, mark people as hired or do not contact so the decision binds the whole team, and export any result. Built for a US based home care staffing company, embedded in the dashboard recruiters already use.",
    note: "Private tool, no public launch. A guided walkthrough is available on request.",
    stack: [
      "Vanilla JavaScript",
      "Python data pipeline",
      "Cloudflare Workers + KV",
      "LLM job-description parsing",
      "Security-hardened",
    ],
  },
  {
    name: "Poultry POS & Inventory",
    short: "Sales and stock for a farm supply store",
    href: "/apps/poultry-pos",
    tagline:
      "A complete point-of-sale and inventory system for an agri-supply store, running entirely in your browser.",
    body: "Overview dashboard with sales and net-income trends, a cashier POS screen with change computation, product inventory with low-stock alerts, restock history, and sales reports. The production version is licensed software with key-based activation; this demo signs you straight into a sample store pre-loaded with two months of sales.",
    tryThis: "Ring up a sale in the POS tab, then watch the Overview stats and charts update.",
    stack: ["Vanilla JavaScript", "HTML/CSS", "localStorage"],
  },
  {
    name: "MidasBoard - Auto Dashboard Generator",
    short: "Drop in a spreadsheet, get a dashboard",
    shortName: "MidasBoard",
    href: "/apps/midasboard",
    tagline: "Drop in any Excel or CSV file and get an instant, polished dashboard.",
    body: "MidasBoard auto-detects your columns, picks sensible KPIs, and renders charts on the fly, no configuration. Everything is processed client-side, so your file never leaves your browser.",
    tryThis: "Drag in any spreadsheet, a sales or expenses export works great.",
    stack: ["JavaScript", "Chart.js", "SheetJS"],
  },
  {
    name: "Automation OS",
    short: "My portfolio as a desktop computer",
    href: "/apps/automation-os",
    tagline: "My portfolio, reimagined as a desktop operating system.",
    body: "Draggable, resizable windows, a taskbar, a start-style sidebar, and mini-apps, including MidasBoard embedded as one of the apps. The entire OS is a single hand-written HTML file. Best experienced on a desktop screen.",
    tryThis: "Open a few windows, drag them around, and snap them like a real desktop.",
    stack: ["Single-file HTML/CSS/JS"],
  },
  {
    name: "ClinicFlow - Clinic Management SaaS",
    short: "Bookings, patients and invoices for a clinic",
    shortName: "ClinicFlow",
    href: "https://clinicflow-demo-rust.vercel.app",
    tagline:
      "A multi-tenant clinic management system - patients, staff & public booking, invoicing, and a compliance-minded design built for real medical data.",
    body: "Patient records, a staff + public self-booking calendar, a patient pipeline (kanban), a services catalog, invoicing with manual payment verification, clinical documents, a communication log, and a marketing content board. Built with real multi-tenant row-level security, private document storage, and audit logging, designed for PH Data Privacy Act / HIPAA-style handling of patient data. Log in with the demo account below to see it fully populated, or try the public booking flow with no login at all.",
    tryThis:
      "Open the patient pipeline (kanban) and drag a card between stages, or visit /book/sunrise to try the public booking flow.",
    stack: ["Next.js", "Supabase (Postgres + Auth + Storage + RLS)", "TypeScript", "TanStack Query", "shadcn/ui"],
    credentials: {
      email: "artemioinojales141524+clinicdemo@gmail.com",
      password: "ClinicDemo2026!",
    },
  },
];
