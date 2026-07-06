"use client";

import { trackEvent, type AnalyticsEvent } from "@/app/actions";

function sessionId(): string {
  const key = "showroom_session";
  let id = sessionStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(key, id);
  }
  return id;
}

const fired = new Set<string>();

// Client-side tracking helper. Deduplicates per (event, demoSlug) within a
// page lifetime and never throws — analytics must not break demos.
export function track(
  event: AnalyticsEvent["event"],
  opts: { demoSlug?: string; once?: boolean } = {}
): void {
  try {
    const dedupeKey = `${event}:${opts.demoSlug ?? ""}`;
    if (opts.once && fired.has(dedupeKey)) return;
    fired.add(dedupeKey);
    void trackEvent({
      sessionId: sessionId(),
      event,
      demoSlug: opts.demoSlug,
      page: window.location.pathname,
    });
  } catch {
    // ignore
  }
}
