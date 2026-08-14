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

export interface ChatTranscriptLine {
  role: "bot" | "user";
  text: string;
}

export interface ChatLeadInput {
  name: string;
  email: string;
  query: string;
  transcript: ChatTranscriptLine[];
  sourcePage?: string;
  sessionId?: string;
}

export interface ChatLeadResult {
  ok: boolean;
  /** "invalid" is bad input; "undelivered" means nothing accepted the lead. */
  reason?: "invalid" | "undelivered";
}

/**
 * Lead capture from the chat widget. Emails the owner first so a lead still
 * arrives when Supabase is absent, and attaches the conversation so far, which
 * is usually more useful than the form fields on their own.
 */
export async function submitChatLead(
  input: ChatLeadInput
): Promise<ChatLeadResult> {
  const name = String(input?.name ?? "").trim();
  const email = String(input?.email ?? "").trim();
  const query = String(input?.query ?? "").trim();
  const sourcePage = String(input?.sourcePage ?? "").trim();

  if (name.length < 2 || !/.+@.+\..+/.test(email)) {
    return { ok: false, reason: "invalid" };
  }

  // Cap the transcript so a long session cannot bloat the email or the row.
  const transcript = Array.isArray(input?.transcript)
    ? input.transcript.slice(-40)
    : [];
  const rendered = transcript
    .map((m) => `${m.role === "user" ? "Visitor" : "Assistant"}: ${m.text}`)
    .join("\n\n");

  const emailed = await sendOwnerEmail(
    `New chat lead: ${name}`,
    [
      `Name: ${name}`,
      `Email: ${email}`,
      `Looking for: ${query || "(not stated)"}`,
      `Page: ${sourcePage || "unknown"}`,
      "",
      "--- Conversation ---",
      rendered || "(no messages yet)",
    ].join("\n"),
    email
  );

  let stored = false;
  const supabase = getSupabase();
  if (supabase) {
    const { error } = await supabase.from("leads").insert({
      name,
      email,
      company: null,
      message: query || null,
      source_page: sourcePage || null,
      demo_interactions: { source: "chat_widget", transcript },
    });
    if (error) console.error("chat lead insert failed:", error.message);
    else stored = true;
  }

  if (!emailed && !stored) {
    // Last resort so a real enquiry is still recoverable from the runtime
    // logs while the mail or database credentials are being sorted out.
    console.error(
      "LEAD NOT DELIVERED (no mail, no database):",
      JSON.stringify({ name, email, query, sourcePage })
    );
    return { ok: false, reason: "undelivered" };
  }

  await trackEvent({
    sessionId: input?.sessionId || "unknown",
    event: "lead_submitted",
    page: sourcePage || undefined,
  });

  return { ok: true };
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
