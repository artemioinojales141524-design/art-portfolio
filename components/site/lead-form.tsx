"use client";

import { useActionState } from "react";
import { submitLead, type LeadFormState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/lib/site";

const initialState: LeadFormState = { status: "idle" };

export function LeadForm({ sourcePage = "/contact" }: { sourcePage?: string }) {
  const [state, formAction, pending] = useActionState(
    submitLead,
    initialState
  );

  if (state.status === "success") {
    return (
      <div className="rounded-lg border bg-accent p-6 text-center">
        <p className="font-medium text-accent-foreground">
          Got it — I&apos;ll reply within one business day.
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Want to skip the wait? Grab a time on the calendar.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="source_page" value={sourcePage} />
      {/* Filled client-side; ties the lead to its analytics session. */}
      <input
        type="hidden"
        name="session_id"
        ref={(el) => {
          if (el) el.value = sessionStorage.getItem("showroom_session") ?? "";
        }}
      />
      {/* Honeypot — hidden from humans, bots fill it in */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required placeholder="Jane Doe" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="jane@youragency.com"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="company">Agency / company</Label>
        <Input id="company" name="company" placeholder="Your agency name" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">What would you like to automate?</Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell me about the process that eats the most time…"
        />
      </div>

      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? "Sending…" : "Send message"}
      </Button>

      {(state.status === "error" || state.status === "fallback") && (
        <p className="text-sm text-muted-foreground">
          {state.status === "error"
            ? "Something went wrong sending your message. "
            : ""}
          Email me directly at{" "}
          <a
            href={`mailto:${site.email}`}
            className="font-medium text-primary underline underline-offset-4"
          >
            {site.email}
          </a>
        </p>
      )}
    </form>
  );
}
