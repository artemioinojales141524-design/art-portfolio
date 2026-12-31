import { getWorkflows } from "@/lib/workflows";

/** How the Workflows page groups and draws the entries in data/workflows.json.
    Steps only restate what each entry's problem and result already say. */
export type StepIcon =
  | "ai" | "bell" | "branch" | "calendar" | "call" | "clock" | "file"
  | "mail" | "start" | "sync" | "tag" | "text" | "ticket" | "user";

export interface Step {
  icon: StepIcon;
  label: string;
}

export interface WorkflowRow {
  ids: string[];
  /** The numbered name, e.g. "WF-01 - New Lead Form → Booked Call Sequence". */
  name: string;
  /** The same thing in plain words. */
  title: string;
  steps: Step[];
  before: string;
  now: string;
  tools: string[];
  caseStudy?: string;
}

export interface WorkflowGroup {
  name: string;
  count: number;
  rows: WorkflowRow[];
}

/** Ids, title, then the steps as "icon:label". The first step is the trigger. */
type Entry = [ids: string, title: string, ...steps: string[]];

const groups: Record<string, Entry[]> = {
  Leads: [
    ["wf-65", "Follow up with chat leads", "Chat lead saved", "bell:Team alerted", "mail:Welcome email", "mail:Two more in a week"],
    ["wf-66", "Reply to every contact form", "Contact form sent", "bell:Client alerted", "mail:Instant reply"],
    ["wf-67", "Welcome newsletter sign-ups", "Newsletter sign-up", "tag:Person tagged", "mail:Welcome email"],
    ["wf-64", "Answer Facebook comments with AI", "Facebook comment", "ai:AI sorts it", "text:Reply and message"],
    ["wf-01", "Turn new leads into booked calls", "New lead form", "calendar:Booking sequence", "user:Lead guided to book"],
    ["wf-02", "Act on every lead reply", "Lead replies", "branch:Reply processed", "sync:Next step starts"],
    ["wf-03", "Remind leads who didn't finish booking", "Booking link clicked", "clock:No booking yet", "mail:Reminder sent"],
    ["wf-04", "Confirm and remind booked calls", "Call booked", "mail:Confirmation sent", "clock:Timed reminders"],
    ["wf-05", "Alert a coordinator to family inquiries", "Family inquiry form", "bell:Coordinator alerted"],
    ["wf-06", "Keep in touch for months", "Lead isn't ready yet", "mail:Weekly email", "sync:Repeats for months"],
    ["wf-07", "Answer email replies", "Email reply arrives", "ai:Reply is read", "mail:Smart reply sent"],
    ["wf-08", "Follow up with prospects", "Prospect joins campaign", "mail:First message", "sync:More follow-ups"],
    ["wf-09", "Send holiday campaigns to prospects", "Holiday coming up", "mail:Campaign sent"],
    ["wf-50", "Add newsletter subscribers", "Newsletter sign-up", "sync:Sign-up processed", "user:Added to audience"],
  ],
  "Phone calls": [
    ["wf-10", "Text back every missed call", "Missed call", "text:Text back sent"],
    ["wf-11", "Tell the team when a lead replies", "Lead replies", "bell:Team notified"],
    ["wf-12", "Log new callers the AI answers", "AI answers a new caller", "user:Contact created", "branch:Added to pipeline", "bell:Team notified"],
    ["wf-13", "Send unclear calls to a person", "AI call needs review", "branch:Moved to review", "bell:Team notified"],
    ["wf-14", "Move qualified callers forward", "AI call is qualified", "tag:Caller categorized", "branch:Stage updated", "bell:Team notified"],
    ["wf-15", "Track calls still in follow-up", "Call needs follow-up", "tag:Call tagged", "branch:Status tracked", "bell:Team notified"],
  ],
  Hiring: [
    ["wf-28", "Take in new applicants", "Application sent", "tag:Applicant tagged", "branch:Added to pipeline"],
    ["wf-29", "Invite applicants who pass screening", "Screening passed", "calendar:Interview invite"],
    ["wf-30", "Confirm and remind interviews", "Interview booked", "mail:Confirmation sent", "clock:Reminders sent"],
    ["wf-31", "Sort who showed up", "Interview time", "branch:Showed, no-show or cancelled", "sync:Pipeline updated"],
    ["wf-32", "Route first interview results", "First interview done", "branch:Passed, failed or shortlisted"],
    ["wf-33", "Go from client interview to onboarding", "Client interview done", "branch:Result routed", "user:Onboarding starts"],
    ["wf-34", "Route re-screening results", "Re-screening done", "branch:Passed or failed"],
    ["wf-35", "Send paperwork links", "Paperwork needed", "file:Links sent"],
    ["wf-36", "Chase unfinished paperwork", "Paperwork sent", "clock:Follow-ups start"],
    ["wf-37", "Send training logins", "Training starts", "mail:Login details sent"],
    ["wf-38", "Update status after training", "Training finished", "sync:Status updated"],
    ["wf-39", "Create logins for new hires", "Onboarding starts", "user:Login created"],
    ["wf-40", "Welcome new hires", "New hire added", "mail:Welcome sequence"],
    ["wf-41", "Clean up after onboarding", "Hire becomes active", "sync:Temporary records cleared"],
    ["wf-42", "Start the compliance review", "Applicant reaches review", "branch:Review starts"],
    ["wf-43", "Restart former staff", "Rehire tag added", "user:Rehire starts", "sync:Status updated"],
    ["wf-44", "Invite rehires to book", "Rehire starts", "calendar:Booking invite"],
    ["wf-45", "Give recruiters their next task", "Candidate changes stage", "file:Task created", "bell:Recruiter notified"],
    ["wf-46", "Remind recruiters about open tasks", "Task still open", "clock:Reminders sent"],
    ["wf-47", "Find virtual assistants", "Client account chosen", "mail:VA outreach runs"],
  ],
  Compliance: [
    ["wf-20 wf-21 wf-22 wf-23", "Warn before a credential expires", "Credential expiring", "clock:30 days left", "clock:20 days left", "clock:10 days left", "bell:5 days left"],
    ["wf-16 wf-17 wf-18", "Warn before an authorization expires", "Authorization expiring", "clock:30 days left", "clock:14 days left", "bell:7 days left"],
    ["wf-19", "Show who is compliant", "Caregiver record", "file:Credentials checked", "tag:Compliant, expiring or non-compliant"],
    ["wf-24", "Mark expired credentials", "Credential expires", "sync:Status updated"],
    ["wf-25", "Clear renewed caregivers for work", "Credential renewed", "user:Eligible again"],
    ["wf-26", "Catch what slipped through", "One day past the date", "bell:Reminder sent"],
  ],
  "Help desk": [
    ["wf-60", "Turn support forms into tickets", "Support form sent", "ticket:Ticket created", "tag:Topic and priority set"],
    ["wf-61", "Alert the team to new tickets", "New ticket", "bell:Team emailed"],
    ["wf-62", "Tell the team when a customer replies", "Customer replies", "mail:Team gets the reply", "ticket:Link to the ticket"],
    ["wf-63", "Escalate late tickets", "Response time missed", "tag:Marked Urgent", "file:Private note added", "bell:Team emailed"],
    ["wf-58", "Send tickets to n8n", "Ticket created", "sync:Sent to n8n"],
  ],
  "Client care": [
    ["wf-48", "Ask for Google reviews", "Service completed", "mail:Review request sent"],
    ["wf-49", "Confirm survey answers", "Survey sent in", "mail:Confirmation sent"],
    ["wf-51", "Send holiday emails", "Holiday date", "tag:Contacts by tag", "mail:Email sent"],
    ["wf-52", "Remember client birthdays", "Client birthday", "mail:Yearly message"],
    ["wf-53", "Remember client anniversaries", "Client anniversary", "mail:Yearly message"],
  ],
  Records: [
    ["wf-59", "Process time entries", "Time form sent", "sync:Entry cleaned up", "file:Ready for payroll"],
    ["wf-27", "Keep contacts and deals in sync", "Contact changes", "sync:Opportunity updated"],
    ["wf-57", "Sort contacts by type", "Contact", "tag:Type set"],
    ["wf-54", "Act on contacts that match a filter", "Contact matches filter", "branch:Next step starts"],
    ["wf-55", "Fix records when staff change", "Team member unassigned", "sync:Records updated"],
    ["wf-56", "Remove blocked contacts", "Blocked tag added", "user:Removed from flows"],
  ],
};

/** One name and text for reminders that belong to the same countdown. */
const together: Record<string, { name: string; before: string; now: string }> = {
  "wf-20": {
    name: "WF-20 to WF-23 - Credential Expiry → 30, 20, 10 & 5-Day Reminders",
    before: "Caregiver credentials expired because nobody tracked renewals in advance.",
    now: "Reminders go out 30, 20, 10 and 5 days before, so caregivers have time to renew.",
  },
  "wf-16": {
    name: "WF-16 to WF-18 - Authorization Expiry → 30, 14 & 7-Day Coordinator Reminders",
    before: "Client service authorizations could lapse because nobody tracked the dates.",
    now: "Coordinators are reminded 30, 14 and 7 days before, so there is time to renew.",
  },
};

const caseStudies: Record<string, string> = {
  "Home Page Leads": "/work/home-page-leads",
  "HighLevel Help Desk": "/work/highlevel-help-desk",
};

const toolNames: Record<string, string> = { GHL: "HighLevel" };

export function getWorkflowGroups(): WorkflowGroup[] {
  const left = new Map(getWorkflows().map((w) => [w.id, w]));

  const build = (ids: string[], title: string, steps: Step[]): WorkflowRow => {
    const wf = left.get(ids[0]);
    if (!wf) throw new Error(`Workflow ${ids[0]} is missing or listed twice`);
    for (const id of ids) {
      if (!left.delete(id)) throw new Error(`Workflow ${id} is missing or listed twice`);
    }
    return {
      ids,
      name: together[wf.id]?.name ?? wf.display_name,
      title,
      steps,
      before: together[wf.id]?.before ?? wf.problem,
      now: together[wf.id]?.now ?? wf.result,
      tools: wf.stack.map((t) => toolNames[t] ?? t),
      caseStudy: caseStudies[wf.category],
    };
  };

  const sorted = Object.entries(groups).map(([name, entries]) => ({
    name,
    rows: entries.map(([ids, title, first, ...rest]) =>
      build(ids.split(" "), title, [
        { icon: "start", label: first },
        ...rest.map((s) => {
          const [icon, label] = s.split(":");
          return { icon: icon as StepIcon, label };
        }),
      ]),
    ),
  }));

  // A workflow added to the data but not sorted above still shows up.
  const more = [...left.values()].map((wf) => {
    const title = wf.display_name.replace(/^WF-\d+ - /, "");
    return build(
      [wf.id],
      "",
      title.split(" → ").map((label, i) => ({ icon: i ? "sync" : "start", label })),
    );
  });
  if (more.length) sorted.push({ name: "More", rows: more });

  return sorted.map((g) => ({
    ...g,
    rows: g.rows.sort((a, b) => a.ids[0].localeCompare(b.ids[0])),
    count: g.rows.reduce((n, r) => n + r.ids.length, 0),
  }));
}
