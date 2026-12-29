export const site = {
  name: "Art Inojales",
  brand: "Art The VA Specialist",
  tagline: "I build automation systems that run home care agencies",
  description:
    "Art Inojales - CRM, Automation & AI Specialist. An interactive showroom of production automation: GoHighLevel workflows, n8n AI email routing, compliance dashboards, and payroll automation. Working replicas you can drive yourself.",
  url: "https://artthevaspecialist.space",
  email: "artemioinojales141524@gmail.com",
  bookingUrl: "https://calendar.app.google/ogJ8XDdEYKstkCfw7",
  linkedin: "https://www.linkedin.com/in/artemio-inojales-jr-975497290/",
} as const;

// Opens Gmail's web compose prefilled — unlike mailto:, this works even when
// the visitor has no desktop mail app configured.
export const gmailCompose = (subject: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}&su=${encodeURIComponent(subject)}`;

/** Short menu for the header. Contact and Home live in the footer. */
export const headerNav = [
  { href: "/work", label: "Case studies" },
  { href: "/workflows", label: "Workflows" },
  { href: "/apps", label: "Web apps" },
  { href: "/about", label: "About" },
  { href: "/hire", label: "Hire me" },
] as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Case Studies" },
  { href: "/workflows", label: "GHL Workflows" },
  { href: "/apps", label: "Web Apps" },
  { href: "/about", label: "About" },
  { href: "/hire", label: "Hire Me" },
  { href: "/contact", label: "Contact" },
] as const;
