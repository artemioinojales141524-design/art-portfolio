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
  hero: "office" | "tickets" | "doors" | Screen;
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
      "All 19 posts went live within 8 minutes of the planned time: 13 for the first brand and 6 for the second, as of December 27, 2026.",
      "This is still new. Engagement is very low so far, so I don’t claim more followers, leads or sales. What it shows today is steady posting, with people in control.",
    ],
    role: "I brought the goal, approved each AI employee before it was built, set the approvals and posting days, connected HighLevel and reviewed the posts. AI (Claude) wrote the code and made the content, under my direction.",
    poster: "/brand/thumb-spotlight-studio.webp",
    videoLength: "3:43",
    next: { slug: "home-page-leads", title: "Home Page Leads", image: "/brand/leads.webp", width: 1120, height: 975 },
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
    role: "I brought the client’s request, set the chat rules and limits, built the trial workflow by hand in HighLevel, and published the chat. AI (Claude) wrote the code and email drafts, and set up the chat, contact and newsletter workflows in my browser, under my direction.",
    poster: "/brand/thumb-home-page-leads.webp",
    next: { slug: "highlevel-help-desk", title: "HighLevel Help Desk", image: "/brand/helpdesk.webp", width: 1382, height: 772 },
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
    role: "I set the goal with the client, chose the categories, hours and response times, decided the rollout order, and approved the changes. AI (Claude) did most of the hands-on setup and testing in my browser, under my direction.",
    poster: "/brand/thumb-help-desk.webp",
    videoLength: "3:01",
    next: { slug: "spotlight-studio", title: "Spotlight Studio", image: "/brand/office.webp", width: 2000, height: 1223 },
  },
};
