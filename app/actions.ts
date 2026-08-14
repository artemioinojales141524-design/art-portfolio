"use server";

import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";

export interface LeadFormState {
  status: "idle" | "success" | "error" | "fallback";
  message?: string;
}

/**
 * Sends a lead notification to the site owner. Returns true only when Resend
 * accepted it, so callers can tell a real delivery from a silent no-op and
 * decide what to show the visitor.
 */
async function sendOwnerEmail(
  subject: string,
  text: string,
  replyTo?: string
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_EMAIL;
  if (!apiKey || !to) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Automation Showroom <onboarding@resend.dev>",
        to: [to],
        subject,
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function notifyByEmail(lead: {
  name: string;
  email: string;
  company: string;
  message: string;
}): Promise<boolean> {
  return sendOwnerEmail(
    `New lead: ${lead.name}${lead.company ? ` (${lead.company})` : ""}`,
    `Name: ${lead.name}\nEmail: ${lead.email}\nCompany: ${lead.company}\n\n${lead.message}`,
    lead.email
  );
}

export async function submitLead(
  _prev: LeadFormState,
  formData: FormData
): Promise<LeadFormState> {
  // Spam honeypot: real users never see or fill this field.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { status: "success" };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const sourcePage = String(formData.get("source_page") ?? "").trim();

  if (!name || !/.+@.+\..+/.test(email)) {
    return { status: "error", message: "Please provide a name and a valid email." };
  }

  // Email first, and independently of the database. The mailbox is what
  // actually delivers the lead, so an unconfigured or failing Supabase must
  // never be the reason a real enquiry is lost.
  const emailed = await notifyByEmail({ name, email, company, message });

  const supabase = getSupabase();
  if (!supabase) {
    return emailed ? { status: "success" } : { status: "fallback" };
  }

  const { error } = await supabase.from("leads").insert({
    name,
    email,
    company: company || null,
    message: message || null,
    source_page: sourcePage || null,
  });
  if (error) {
    console.error("lead insert failed:", error.message);
    return emailed ? { status: "success" } : { status: "error" };
  }

  await trackEvent({
    sessionId: String(formData.get("session_id") ?? "unknown"),
    event: "lead_submitted",
    page: sourcePage,
  });

  return { status: "success" };
}

export interface AnalyticsEvent {
  sessionId: string;
  event: "demo_started" | "demo_completed" | "cta_clicked" | "lead_submitted";
  demoSlug?: string;
  page?: string;
  metadata?: Record<string, unknown>;
}

// Fire-and-forget engagement tracking. Silently no-ops without Supabase so
// the site works fully offline per the architecture rules.
export async function trackEvent(evt: AnalyticsEvent): Promise<void> {
  if (!isSupabaseConfigured()) return;
  const supabase = getSupabase();
  if (!supabase) return;
  const { error } = await supabase.from("analytics_events").insert({
    session_id: evt.sessionId,
    event: evt.event,
    demo_slug: evt.demoSlug ?? null,
    page: evt.page ?? null,
    metadata: evt.metadata ?? null,
  });
  if (error) console.error("analytics insert failed:", error.message);
}
