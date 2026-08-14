// Temporary diagnostic for lead delivery. Reports only whether credentials
// are present, never their values. Delete once delivery is confirmed.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const send = new URL(request.url).searchParams.get("send") === "1";

  const hasResendKey = Boolean(process.env.RESEND_API_KEY);
  const hasNotifyEmail = Boolean(process.env.LEAD_NOTIFY_EMAIL);
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.SUPABASE_SERVICE_ROLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );

  // Show only the domain of the notify address, so the check is useful
  // without publishing the full address.
  const notifyDomain = process.env.LEAD_NOTIFY_EMAIL?.split("@")[1] ?? null;

  let resend: { status: number; body: string } | null = null;
  if (send && hasResendKey && hasNotifyEmail) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Automation Showroom <onboarding@resend.dev>",
          to: [process.env.LEAD_NOTIFY_EMAIL],
          subject: "Showroom lead delivery test",
          text: "This is a delivery test from the portfolio chat widget. If you can read this, lead notifications work.",
        }),
      });
      resend = { status: res.status, body: (await res.text()).slice(0, 300) };
    } catch (err) {
      resend = { status: 0, body: String(err).slice(0, 300) };
    }
  }

  return Response.json({
    hasResendKey,
    hasNotifyEmail,
    notifyDomain,
    supabaseConfigured,
    resend,
  });
}
