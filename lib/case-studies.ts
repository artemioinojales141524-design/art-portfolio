/**
 * Page text for the finished case studies. Title, results numbers, tools and
 * video come from the matching file in content/work. A slug that is not listed
 * here still uses the older layout and the text in its MDX file.
 */
export interface Item {
  title: string;
  text: string;
}

export interface Screen {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface CaseStudy {
  headline: string;
  intro: string;
  /** A drawing, or a real screen shown in a yellow frame. */
  hero: "office" | "tickets" | "doors" | "scores" | "punch" | "badge" | "inbox" | Screen;
  /** Show the "See the workflows" button (only for HighLevel workflows). */
  workflows?: boolean;
  why: { title: string; text: string[] };
  /** Either a picture grid (team) or a list next to a real screen. */
  team?: { title: string; people: (Item & { image: string })[] };
  parts?: { title: string; image: Screen; items: Item[] };
  /** Screenshots people can open full size. */
  shots?: { title: string; images: { src: string; label: string }[] };
  /** Adds the three small time tracker workflow demos. */
  timeTrackerWorkflows?: boolean;
  /** Extra links under the demo, such as an SOP. */
  links?: { label: string; href: string }[];
  flow: { title: string; steps: (Item & { on?: boolean })[] };
  extra?: { title: string; items: Item[] };
  hardest: { title: string; text: string[] };
  checks: { title: string; items: Item[] };
  results: string[];
  role: string;
  /** Thumbnail from tools/thumbnail-maker.html. No poster means no video section. */
  poster?: string;
  videoLength?: string;
  /** Replaces the usual line beside the video. */
  videoNote?: string;
  /** Sounds in the video that must be credited by name. */
  sounds?: { name: string; by: string; href: string; license: string; licenseHref: string }[];
  next: { slug: string; title: string; image: string; width: number; height: number };
}

export const caseStudies: Record<string, CaseStudy> = {
  "spotlight-studio": {
    headline: "Ten AI employees, one human who says yes",
    intro:
      "Spotlight Studio finds ideas, writes, designs, checks and schedules Facebook posts. Nothing goes out until a person approves it.",
    hero: "office",
    why: {
      title: "Posting never stops",
      text: [
        "One post sounds easy. But it needs an idea, the words, a design, a fact check, an approval and a schedule. Two days later, you do it all again.",
        "AI can write fast, but it can also get a number wrong. So a person had to stay in charge. The client also wanted a setup that could be reused for more brands.",
      ],
    },
    team: {
      title: "Meet the team",
      people: [
        { title: "Maya, Lead", text: "Says what needs attention", image: "maya" },
        { title: "Kai, Trend Scout", text: "Finds ideas, with sources", image: "kai" },
        { title: "Nora, Strategist", text: "Picks ideas and sets dates", image: "nora" },
        { title: "Theo, Copywriter", text: "Writes the hook and caption", image: "theo" },
        { title: "Iris, Designer", text: "Turns words into slides", image: "iris" },
        { title: "Leo, Video Producer", text: "Makes the short videos", image: "leo" },
        { title: "Vera, Checker", text: "Checks facts and brand rules", image: "vera" },
        { title: "Juno, Scheduler", text: "Sends approved posts", image: "juno" },
        { title: "Remy, Community Manager", text: "Reads comments, never replies", image: "remy" },
        { title: "Ezra, Analyst", text: "Tracks how posts perform", image: "ezra" },
      ],
    },
    flow: {
      title: "How a post moves, and where I step in",
      steps: [
        { title: "Idea", text: "Found, scored and given a date" },
        { title: "Made", text: "Written, then designed or filmed" },
        { title: "Checked", text: "Mistakes go back to be fixed" },
        { title: "Approved", text: "I see exactly what will post", on: true },
        { title: "Scheduled", text: "Sent to HighLevel" },
        { title: "Posted", text: "Only when HighLevel confirms it is live" },
      ],
    },
    hardest: {
      title: "The system couldn’t tell its own post was live",
      text: [
        "The first post went out, but its card stayed in the approved column. HighLevel makes a new record when it publishes a scheduled post, and marks the old one as deleted. The Scheduler was watching the old one.",
        "Now it looks for the new record and waits for the “published” status. “Scheduled” does not mean “posted”. Ask the platform.",
      ],
    },
    checks: {
      title: "When something fails",
      items: [
        { title: "The Checker finds a mistake", text: "The post goes back with the exact fix. This happened to 4 of the first brand’s 17 checked posts." },
        { title: "HighLevel rejects a post", text: "Nothing goes out, and it can be sent again. It happened once, and the post was published after the resend." },
        { title: "My computer is off", text: "HighLevel still publishes on time. The board catches up later." },
      ],
    },
    results: [
      "One setup runs both brands. Each brand picks its own posting days and how many posts it wants. As of December 27, 2026, every post went live within 8 minutes of its planned time.",
      "This is still new. Engagement is very low so far, so I don’t claim more followers, leads or sales. What it shows today is steady posting, with people in control.",
    ],
    role: "I brought the goal, approved each AI employee before it was built, set the approvals and posting days, connected HighLevel and reviewed the posts.",
    poster: "/brand/thumb-spotlight-studio.webp",
    videoLength: "3:43",
    next: { slug: "home-page-leads", title: "Home Page Leads to HighLevel", image: "/brand/leads.webp", width: 1120, height: 975 },
  },

  "home-page-leads": {
    headline: "One home page, four ways to become a lead",
    intro:
      "A visitor can chat, send a message, join the newsletter or start a trial. Each one is saved in HighLevel with the right follow-up.",
    hero: "doors",
    workflows: true,
    why: {
      title: "Visitors could leave without a trace",
      text: [
        "The first home page had two main choices: start a trial or book a walkthrough. If a visitor wasn’t ready for that, all they had was a small pop-up with an email address.",
        "There was no contact form, no newsletter and no chat. The client wanted a chat on the page, and an alert when someone uses it.",
      ],
    },
    parts: {
      title: "What each way does",
      image: { src: "/brand/leads.webp", width: 1120, height: 975, alt: "The chat workflow in HighLevel, ending in a step called Stop: started a free trial" },
      items: [
        { title: "AI chat", text: "Asks for a name and email first, then answers. The team gets an alert." },
        { title: "Contact form", text: "The client gets the message. The visitor gets a reply right away." },
        { title: "Newsletter", text: "First name and email, then a welcome email." },
        { title: "Free trial", text: "A demo account, a card in the sales pipeline, and emails during the trial." },
      ],
    },
    flow: {
      title: "How a lead moves, and when the emails stop",
      steps: [
        { title: "Comes in", text: "Through one of the four ways" },
        { title: "Saved", text: "Added to HighLevel, no copying by hand" },
        { title: "Tagged", text: "So we know how they came in" },
        { title: "Followed up", text: "The right emails go out" },
        { title: "Stopped", text: "Chat emails end when a trial starts", on: true },
      ],
    },
    extra: {
      title: "Keeping the AI chat safe",
      items: [
        { title: "Facts only", text: "It answers from a list of facts about the product. If it isn’t sure, it says so and points to the contact form." },
        { title: "Private", text: "The visitor’s name and email are never sent to the AI." },
        { title: "Limited", text: "A monthly limit means the cost can’t run away." },
      ],
    },
    hardest: {
      title: "Making the emails stop at the right time",
      text: [
        "Someone can chat today and start a trial tomorrow. Without a stop rule, they get two sets of emails at once. I wanted two stop rules in one workflow, but HighLevel allows only one Goal step in each. So the trial rule stayed, and the booking rule moved to a small second workflow.",
        "Then it happened for real. One person used the chat, then started a trial about 30 hours later. The chat emails stopped on their own.",
      ],
    },
    checks: {
      title: "What was tested",
      items: [
        { title: "Chat answers", text: "10 of 10 test questions were right, in about 2 to 5 seconds each." },
        { title: "Emails and forms", text: "The full chat series arrived for both test leads. Each form passed two tests." },
        { title: "The chat can’t save a lead", text: "The visitor can still chat, and sees a contact form button. Tested on a copy of the site." },
        { title: "Not tested yet", text: "Stopping the chat emails after a reply or a booking." },
      ],
    },
    results: [
      "This is still new. As of December 28, 2026, one real person had come in, first through the chat and then as a trial. The other entries were our own tests, so I don’t claim more leads or sales.",
      "Still to improve: the trial emails need a few fixes, like a missing subject line.",
    ],
    role: "I brought the client’s request, set the chat rules and limits, built the trial workflow by hand in HighLevel, and published the chat.",
    poster: "/brand/thumb-home-page-leads.webp",
    next: { slug: "highlevel-help-desk", title: "HighLevel Help Desk and Ticketing", image: "/brand/helpdesk.webp", width: 1382, height: 772 },
  },

  "highlevel-help-desk": {
    headline: "Every request gets a ticket and a deadline",
    intro:
      "A support system in HighLevel. Requests come in by form or email, and the team is alerted if one waits too long.",
    hero: "tickets",
    workflows: true,
    why: {
      title: "An inbox has no deadlines",
      text: [
        "Support requests came in through a normal email inbox. There was no ticket, no deadline, and no easy way to see who was handling what.",
        "The client wanted HighLevel’s new Help Desk, starting with one account. It also had to be easy to copy, because more accounts would need the same thing.",
      ],
    },
    parts: {
      title: "Four automations do the work",
      image: { src: "/brand/helpdesk.webp", width: 1382, height: 772, alt: "The HighLevel workflow that turns a submitted form into a ticket" },
      items: [
        { title: "Form to ticket", text: "A support form creates a ticket with the right topic and priority." },
        { title: "New ticket alert", text: "Any new ticket, from the form or email, emails the team." },
        { title: "Customer replied", text: "The team gets the reply and a link to the ticket." },
        { title: "Late ticket", text: "It turns Urgent, gets a private note, and emails the team again." },
      ],
    },
    flow: {
      title: "How a request moves, and where a person steps in",
      steps: [
        { title: "Request", text: "By form or email" },
        { title: "Ticket", text: "Given a priority and a deadline" },
        { title: "Alert", text: "The team gets an email" },
        { title: "Reply", text: "AI can draft it. A person sends it", on: true },
        { title: "Answer", text: "The customer’s reply goes to the team" },
        { title: "If it’s late", text: "Marked Urgent, team alerted again" },
      ],
    },
    extra: {
      title: "The deadlines",
      items: [
        { title: "Normal ticket", text: "First reply in 1 hour. Fixed within 4 working hours." },
        { title: "Urgent ticket", text: "First reply in 15 minutes. Fixed within 2 working hours." },
        { title: "Waiting on the customer", text: "The timer pauses until they answer." },
      ],
    },
    hardest: {
      title: "“1 day” did not mean one day",
      text: [
        "The goal was to fix normal tickets in one day. In HighLevel, “1 day” means 24 working hours, which is several workdays. Checking the deadline on a test ticket showed the gap.",
        "The targets are now set in hours, matched to the team’s support hours, in all four accounts. Test the deadline on an actual ticket. Don’t trust the label.",
      ],
    },
    checks: {
      title: "What was tested",
      items: [
        { title: "Form and alert", text: "The form created a ticket and alerted the team in all four accounts." },
        { title: "Replies", text: "They reached the customer from the support address in all four." },
        { title: "Customer answers", text: "They landed back in the same ticket in three of the four. The last one was waiting on two DNS records from the client." },
        { title: "Late tickets", text: "Tested in the first account." },
      ],
    },
    results: [
      "Four accounts are set up. The first took less than an hour, and each copy took about 20 minutes.",
      "These results come from test tickets. Time saved for real customers has not been measured yet.",
    ],
    role: "I set the goal with the client, chose the categories, hours and response times, decided the rollout order, and approved the changes.",
    poster: "/brand/thumb-help-desk.webp",
    videoLength: "3:01",
    next: { slug: "spotlight-studio", title: "Spotlight Studio: AI Social Media Team", image: "/brand/office.webp", width: 2000, height: 1223 },
  },

  "resume-scoring-pipeline": {
    headline: "Every résumé scored, with a reason for each score",
    intro:
      "Résumés from three places are read and scored against eight VA roles. Recruiters paste a job description and get a ranked shortlist.",
    hero: "scores",
    why: {
      title: "Hundreds of résumés, read one by one",
      text: [
        "Applicants came in from Indeed, the careers form and the old website form. Each résumé had to be opened and judged against eight VA roles.",
        "Scoring in batches on my laptop worked for the first 3,103. But new résumés kept coming, and every batch needed me.",
      ],
    },
    parts: {
      title: "What each part does",
      image: { src: "/brand/resume.webp", width: 1300, height: 605, alt: "Score sheet for a sample candidate, with a short reason under each score" },
      items: [
        { title: "Three ways in", text: "The careers form, an Indeed folder and the old website form are all scored the same way." },
        { title: "Duplicate check", text: "Anyone already in the pool is skipped before it costs anything." },
        { title: "AI scorer", text: "Reads PDFs, scans and Word files, then scores 8 roles from 0 to 3, each with evidence." },
        { title: "Search page", text: "Scores, reasons and the résumé in one place for the recruiters." },
      ],
    },
    flow: {
      title: "How a résumé moves, and where a person steps in",
      steps: [
        { title: "Arrives", text: "By form or a Drive folder" },
        { title: "Checked", text: "Duplicates are skipped, free" },
        { title: "Scored", text: "8 roles, a reason for each" },
        { title: "Saved", text: "Added to the search page" },
        { title: "Shortlisted", text: "A recruiter pastes a job description, and the filters set themselves", on: true },
        { title: "Invited", text: "The recruiter picks who gets a booking link" },
      ],
    },
    shots: {
      title: "The real workflow",
      images: [
        { src: "/work/resume-scoring-run.webp", label: "One résumé going through n8n. The green path is the one it took. This run took 33 seconds." },
      ],
    },
    hardest: {
      title: "The AI wrote “placeholder” as its reasons",
      text: [
        "On the first live test, the scores looked fine, but the reason under each one said “placeholder”. It even gave HR a 0 to someone who had worked a year as an HR Assistant. Locking the answer into a strict format had made the AI skip its thinking.",
        "I removed the lock, asked for the evidence before each score, and added a check that turns away empty or repeated reasons. A score without real evidence is worse than no score.",
      ],
    },
    checks: {
      title: "When something fails",
      items: [
        { title: "The AI can’t be reached", text: "Nothing is saved. The file stays in the folder, and the next run tries again." },
        { title: "The answer can’t be used", text: "The applicant is still added, marked for a person to read. This happened 5 times out of 988." },
        { title: "Too many at once", text: "A run of about 100 crashed n8n in October. Nothing was lost, and runs are now capped at 25." },
        { title: "Same person applies again", text: "Skipped before scoring, so nobody is added or paid for twice. A test took 4.5 seconds." },
      ],
    },
    results: [
      "More than 4,000 résumés scored as of December 30, 2026. The first 3,103 were done in batches, and 988 were scored automatically since September. A recruiter can now go through 20 scored résumés in under an hour. That’s my estimate, not timed.",
      "On a 30-résumé test, scores matched the earlier ones exactly 74% of the time, and within one point 98% of the time. Hiring results are not measured yet.",
    ],
    role: "I took the request from my boss, set the scoring rules with their approval, chose what happens when something fails, and tested each way in live. AI (Claude) wrote the workflows and code, and does the scoring, under my direction.",
    poster: "/brand/thumb-resume-scoring-v2.webp",
    videoLength: "2:21",
    next: { slug: "va-time-tracker", title: "Time Tracker and Payroll", image: "/brand/time.webp", width: 1300, height: 506 },
  },

  "va-time-tracker": {
    headline: "Punches, timesheets, paystubs and requests, all running on their own",
    intro:
      "20 VAs punch in and out on one page. Their hours turn into timesheets and paystub PDFs without anyone copying numbers.",
    hero: "punch",
    why: {
      title: "Hours were tracked by hand",
      text: [
        "Mistakes reached payroll, and VAs couldn’t easily see their own hours before payday.",
        "Overtime and time-off requests got lost in chats. So I built one system for all of it.",
      ],
    },
    parts: {
      title: "What each part does",
      image: { src: "/brand/paystub-workflow.webp", width: 1010, height: 450, alt: "The n8n workflow that checks each paystub PDF, emails it and saves it to Google Drive" },
      items: [
        { title: "Punch page", text: "Clock in, lunch, breaks and overtime. Only work Google accounts can open it." },
        { title: "Timesheets", text: "Every night, n8n copies finished days into the main sheet, which works out the hours." },
        { title: "Requests", text: "Overtime and time off go through a form. The client approves or denies by email." },
        { title: "Paystubs", text: "On payday Friday at 6 PM, n8n emails each VA a PDF and saves a copy in their folder." },
      ],
    },
    flow: {
      title: "How a punch becomes a paystub",
      steps: [
        { title: "Punched", text: "One click on the punch page" },
        { title: "Logged", text: "Saved in a plain punch log" },
        { title: "Added up", text: "Hours worked out every night" },
        { title: "Reminded", text: "3 emails ask VAs to check their hours by Monday, 6 PM" },
        { title: "Corrected", text: "Payroll fixes wrong punches before payday", on: true },
        { title: "Paid", text: "Paystub PDF sent and filed" },
      ],
    },
    timeTrackerWorkflows: true,
    shots: {
      title: "The real workflows",
      images: [
        { src: "/work/time-tracker-nightly-sync.webp", label: "The nightly copy in n8n, at 12:15 AM Pacific" },
        { src: "/work/time-tracker-approval.webp", label: "A test overtime request. The client approves it in one click, with no login" },
      ],
    },
    hardest: {
      title: "Everyone punches in at 8 AM",
      text: [
        "At the morning rush, some punches failed with a “lock timeout” error. One formula column recalculated every row on every punch, so punches waited in line until they timed out.",
        "A database would have meant rebuilding the paystubs from scratch. Instead, I moved punches to their own file with no formulas. A punch now saves in 1.6 to 2.8 seconds.",
      ],
    },
    checks: {
      title: "When something goes wrong",
      items: [
        { title: "A punch doesn’t save", text: "The page tries again twice, then shows a clear message." },
        { title: "A paystub isn’t a real PDF", text: "I get an alert, and nothing is sent to the VA. It hasn’t happened yet." },
        { title: "An approve link is clicked twice", text: "The second click only says the request was already decided. Tested." },
        { title: "A shift runs past midnight", text: "It waits until the shift ends before it’s copied." },
      ],
    },
    results: [
      "20 active VAs use it as of December 30, 2026. Paystub PDFs have reached every VA’s folder each pay period since the 2026 paystubs started.",
      "Payroll now checks for late punches and long breaks, and fixes a punch when a VA has a valid reason. The time this saves has not been measured.",
    ],
    role: "I built the time tracker in Apps Script, set up the sheets and the n8n workflows, planned the fix with my manager and moved the punches over.",
    poster: "/brand/thumb-time-tracker-v2.webp",
    videoLength: "2:57",
    next: { slug: "spotlight-studio", title: "Spotlight Studio: AI Social Media Team", image: "/brand/office.webp", width: 2000, height: 1223 },
  },

  "caregiver-compliance-dashboard": {
    headline: "Every caregiver credential, checked on one screen",
    intro:
      "A dashboard inside HighLevel that shows who is compliant and whose credentials expire next. No more opening caregivers one by one.",
    hero: "badge",
    why: {
      title: "One caregiver at a time",
      text: [
        "Each caregiver has 5 required credentials, and each one expires on its own date. The compliance officer had to open every caregiver in the old system and read each date.",
        "That took about 2 hours a day. With 60 caregivers, one missed date can mean someone works a shift while non-compliant.",
      ],
    },
    parts: {
      title: "What each part does",
      image: { src: "/brand/compliance-table.webp", width: 942, height: 796, alt: "The dashboard table with sample caregivers, showing a status and a colored date for each credential" },
      items: [
        { title: "HighLevel fields", text: "One field for each credential the agency must track." },
        { title: "Sync workflow", text: "n8n copies every caregiver’s dates from HighLevel to a Google Sheet." },
        { title: "Dashboard workflow", text: "n8n reads the sheet, sets each caregiver’s status and builds the page." },
        { title: "The dashboard", text: "Lives inside HighLevel, with filters, charts and a color for every date." },
      ],
    },
    flow: {
      title: "How a credential gets checked",
      steps: [
        { title: "Exported", text: "Credentials come out of the old system" },
        { title: "Cleaned", text: "One row per caregiver, ready to import" },
        { title: "Imported", text: "Saved on each caregiver in HighLevel" },
        { title: "Synced", text: "n8n copies the dates to a sheet" },
        { title: "Checked", text: "The worst credential sets the status", on: true },
        { title: "Followed up", text: "The officer acts on red and amber" },
      ],
    },
    shots: {
      title: "The real workflows",
      images: [
        { src: "/work/compliance-sync-workflow.webp", label: "The sync workflow, from HighLevel to the sheet" },
        { src: "/work/compliance-dashboard-workflow.webp", label: "The dashboard workflow, from the sheet to the page" },
      ],
    },
    extra: {
      title: "How the status is set",
      items: [
        { title: "Non-compliant", text: "Any required credential is expired or missing." },
        { title: "3, 7 or 30 days", text: "The soonest expiry sets the warning." },
        { title: "Either one counts", text: "TB test or chest X-ray, CPR or first aid, and any 1 of 5 IDs." },
        { title: "Compliant", text: "All 5 are valid for more than 30 days." },
      ],
    },
    hardest: {
      title: "New hires looked like failures",
      text: [
        "A big import added 18 caregivers with nothing on file yet. The dashboard marked them all red, next to caregivers with real lapses. Non-compliant jumped from 11 to 31, and the officer couldn’t tell who needed a follow-up and who was just new.",
        "Now they get their own grey badge, “No certifications yet”, and their own filter. They still count as non-compliant, because they are. But red is kept for real lapses: 13 of the 31.",
      ],
    },
    checks: {
      title: "What can fail, and what was tested",
      items: [
        { title: "HighLevel returns no caregivers", text: "The sheet is not cleared, so the dashboard keeps the last good data." },
        { title: "One caregiver fails to load", text: "Retried, then flagged instead of saved as a blank row." },
        { title: "Rows doubled once", text: "After a big import the board showed 92 instead of 60. I found the cause and fixed the sync." },
        { title: "Checked by hand", text: "All 32 caregivers at the time matched the dashboard, and 286 imported values had 0 errors." },
      ],
    },
    results: [
      "60 caregivers are tracked on one screen, and the dashboard is live in 4 HighLevel accounts.",
      "The 10 hours a week is my estimate from working with the compliance officer. It has not been measured.",
    ],
    role: "I work with a home care agency. I created the fields in HighLevel for the credentials the agency tracks, built both workflows in n8n, imported the data and put the dashboard in 4 accounts.",
    poster: "/brand/thumb-compliance-dashboard-v2.webp",
    videoLength: "2:45",
    next: { slug: "resume-scoring-pipeline", title: "Résumé Scoring", image: "/brand/resume.webp", width: 1300, height: 605 },
  },

  "ai-email-orchestrator": {
    headline: "Every email sorted and sent to the right person",
    intro:
      "An n8n system that reads a shared inbox, works out what each email is about and forwards it in seconds. If it isn’t sure, a person decides.",
    hero: "inbox",
    why: {
      title: "Urgent emails sat unread",
      text: [
        "Job applications, client questions, invoices and ads all landed in one inbox. Staff read and forwarded each one by hand.",
        "If a caregiver called off a shift at 6 AM, nobody knew until someone opened the inbox.",
      ],
    },
    parts: {
      title: "What each part does",
      image: { src: "/brand/email-rules.webp", width: 1320, height: 480, alt: "The n8n workflow that matches each email to a rule, then forwards it or sends an alert" },
      items: [
        { title: "Rules version", text: "Looks for keywords, so I can always say why an email went where it did." },
        { title: "AI version", text: "Reads the whole email and catches wording the rules miss." },
        { title: "The log", text: "Every decision is saved in a Google Sheet, so the team can check it." },
        { title: "Error alert", text: "If a workflow stops, I get an email that says where it failed." },
      ],
    },
    flow: {
      title: "How an email finds the right person",
      steps: [
        { title: "Received", text: "A new email lands in the shared inbox" },
        { title: "Read", text: "n8n pulls out the text" },
        { title: "Sorted", text: "The AI picks 1 of 9 groups" },
        { title: "Logged", text: "The choice and a short summary are saved" },
        { title: "Sent", text: "It goes to the person who handles that group" },
        { title: "Not sure?", text: "A person gets an alert and decides", on: true },
      ],
    },
    shots: {
      title: "The real workflows",
      images: [
        { src: "/work/email-orchestrator-ai.webp", label: "The AI version. Internal emails get a second, closer sort" },
        { src: "/work/email-orchestrator-alert.webp", label: "The error alert. It emails me when a workflow fails" },
      ],
    },
    hardest: {
      title: "My first groups were wrong",
      text: [
        "Nobody could say what was really in the inbox, so my first list of groups was a guess. Before building, I ran 699 real emails from 3 months through an AI and logged what each one was.",
        "“Support” barely existed, so I removed it. Call recaps from the phone system were so common that they needed smaller groups of their own, such as call-offs and late arrivals.",
      ],
    },
    checks: {
      title: "When something goes wrong",
      items: [
        { title: "The AI sends back a broken answer", text: "It’s saved as an error for a person to review, so the email isn’t lost." },
        { title: "No group fits", text: "It goes to a person and to its own sheet. The system doesn’t guess." },
        { title: "It’s spam", text: "It’s logged but never forwarded." },
        { title: "Too many emails at once", text: "A short wait between emails keeps the AI inside its limit." },
      ],
    },
    results: [
      "Both versions are published in n8n. Emails are sorted in seconds, and unclear ones still go to a person.",
      "The time this saves has not been measured.",
    ],
    role: "I studied the inbox, chose the groups, and built both versions and the error alert in n8n.",
    poster: "/brand/thumb-email-orchestrator-v2.webp",
    videoLength: "1:23",
    videoNote: "A short video with sample emails and the real workflow.",
    sounds: [
      { name: "Pop-up/notification.wav", by: "GabrielAraujo", href: "https://freesound.org/people/GabrielAraujo/sounds/242502", license: "CC BY 3.0", licenseHref: "https://creativecommons.org/licenses/by/3.0/" },
      { name: "Notification Chime", by: "Sirkoto51", href: "https://freesound.org/people/Sirkoto51/sounds/449547", license: "CC BY 4.0", licenseHref: "https://creativecommons.org/licenses/by/4.0/" },
    ],
    next: { slug: "caregiver-compliance-dashboard", title: "Compliance Dashboard", image: "/brand/compliance.webp", width: 1300, height: 1254 },
  },
};
