/** Short copy and pictures for the project cards (home page and /work). */
export interface WorkCardData {
  slug: string;
  title: string;
  line: string;
  /** Second sentence, shown next to the video on the home page. */
  more: string;
  result: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  /** Thumbnail to use until the case study has its own poster. */
  poster?: string;
  /** Transparent picture that fills the frame instead of sitting in it. */
  cutout?: boolean;
  alignRight?: boolean;
}

export const workCards: WorkCardData[] = [
  {
    slug: "spotlight-studio",
    title: "Spotlight Studio: AI\u00a0Social Media Team",
    line: "Ten AI employees run a social media calendar. A person approves every post.",
    more: "The team finds ideas, writes captions, designs posts, checks facts and sets the schedule.",
    result: "One setup, as many posts as you plan.",
    image: "/brand/office.webp",
    width: 2000,
    height: 1223,
    alt: "A 3D office with ten AI employees at their desks",
    cutout: true,
  },
  {
    slug: "home-page-leads",
    title: "Home Page Leads to HighLevel",
    line: "Four ways for a visitor to become a lead, all saved in HighLevel with the right follow-up.",
    more: "Visitors can use the AI chat, contact form, newsletter or free trial.",
    result: "4 ways in, one home page.",
    image: "/brand/leads.webp",
    width: 1120,
    height: 975,
    alt: "HighLevel workflow with a step that stops the emails",
  },
  {
    slug: "highlevel-help-desk",
    title: "HighLevel Help Desk and Ticketing",
    line: "Every support request becomes a ticket with a deadline and an alert.",
    more: "Requests come in by form or email, and urgent ones get the shortest deadline.",
    result: "4 accounts set up.",
    image: "/brand/helpdesk.webp",
    width: 1382,
    height: 772,
    alt: "HighLevel workflow that turns a form into a ticket",
  },
  {
    slug: "caregiver-compliance-dashboard",
    title: "Compliance Dashboard",
    line: "Shows which caregiver certifications expire next, 30 days ahead.",
    more: "Each caregiver gets a color for their status, and the screen updates itself every day.",
    poster: "/brand/thumb-compliance-dashboard.webp",
    result: "0 surprise expirations since launch.",
    image: "/brand/compliance.webp",
    width: 1300,
    height: 1254,
    alt: "Dashboard of caregiver certifications by status",
  },
  {
    slug: "ai-email-orchestrator",
    title: "AI Email Orchestrator",
    line: "Reads each inbound email and sends it to the right person.",
    more: "Shift call-offs alert the coordinator right away. Unclear emails go to a person.",
    poster: "/brand/thumb-email-orchestrator.webp",
    result: "500+ emails routed a month.",
    image: "/brand/email.webp",
    width: 1300,
    height: 792,
    alt: "Email routing flow with one branch lit up",
    alignRight: true,
  },
  {
    slug: "resume-scoring-pipeline",
    title: "Résumé Scoring",
    line: "Reads every résumé and scores it against eight roles.",
    more: "It handles PDFs, Word files and scans, and gives a short reason for every score.",
    poster: "/brand/thumb-resume-scoring.webp",
    result: "385 résumés cleared from the backlog.",
    image: "/brand/resume.webp",
    width: 1300,
    height: 605,
    alt: "Score sheet for one sample candidate",
  },
  {
    slug: "va-time-tracker",
    title: "Time Tracker and Payroll",
    line: "Staff punch in and out. Timesheets come out ready for payroll.",
    more: "Breaks are deducted automatically, and wrong punches are blocked.",
    poster: "/brand/thumb-time-tracker.webp",
    result: "5+ hours saved each payroll.",
    image: "/brand/time.webp",
    width: 1300,
    height: 506,
    alt: "Time tracker with a finished timesheet",
  },
];
