"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Loader2, MessageCircle, Send, X } from "lucide-react";
import { submitChatLead, type ChatTranscriptLine } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/site/logo";
import { findAnswer, GREETING, STARTER_CHIPS, type KbLink } from "@/lib/chatbot-kb";
import { site } from "@/lib/site";

interface Message {
  id: number;
  role: "bot" | "user";
  text: string;
  links?: KbLink[];
  chips?: string[];
}

const SEEN_KEY = "showroom_chat_seen";
const LEAD_KEY = "showroom_chat_lead";

let nextId = 1;
const makeId = () => nextId++;

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "bot", text: GREETING, chips: STARTER_CHIPS },
  ]);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);

  // Soft gate: the visitor gets one real answer, then we ask who they are.
  const [gateOpen, setGateOpen] = useState(false);
  const [leadDone, setLeadDone] = useState(false);
  const [firstQuestion, setFirstQuestion] = useState("");

  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadQuery, setLeadQuery] = useState("");
  const [sending, setSending] = useState(false);
  const [gateError, setGateError] = useState("");

  const threadRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // The unread badge appears shortly after load, but only once per session so
  // it does not nag a visitor who already opened the chat.
  useEffect(() => {
    let seen = "0";
    let lead = "0";
    try {
      seen = sessionStorage.getItem(SEEN_KEY) ?? "0";
      lead = sessionStorage.getItem(LEAD_KEY) ?? "0";
    } catch {
      // Private mode with storage disabled; fall back to defaults.
    }
    if (lead === "1") setLeadDone(true);
    if (seen === "1") return;
    const t = setTimeout(() => setUnread(1), 1200);
    return () => clearTimeout(t);
  }, []);

  // Keep the newest message in view.
  useEffect(() => {
    threadRef.current?.scrollTo({
      top: threadRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, gateOpen, thinking]);

  useEffect(() => {
    if (open && !gateOpen) inputRef.current?.focus();
  }, [open, gateOpen]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const openPanel = useCallback(() => {
    setOpen(true);
    setUnread(0);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Ignore storage failures; the badge simply reappears next load.
    }
  }, []);

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || thinking) return;

      setDraft("");
      setMessages((prev) => [
        ...prev,
        { id: makeId(), role: "user", text },
      ]);

      const isFirst = firstQuestion === "";
      if (isFirst) {
        setFirstQuestion(text);
        setLeadQuery(text);
      }

      // A short pause reads as a considered reply rather than a canned one.
      setThinking(true);
      setTimeout(() => {
        const intent = findAnswer(text);
        setMessages((prev) => [
          ...prev,
          {
            id: makeId(),
            role: "bot",
            text: intent.answer,
            links: intent.links,
            chips: intent.chips,
          },
        ]);
        setThinking(false);
        if (isFirst && !leadDone) setGateOpen(true);
      }, 450);
    },
    [thinking, firstQuestion, leadDone]
  );

  async function handleGateSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    setGateError("");

    if (leadName.trim().length < 2) {
      setGateError("Please enter your full name.");
      return;
    }
    if (!/.+@.+\..+/.test(leadEmail.trim())) {
      setGateError("Please enter a valid email address.");
      return;
    }

    setSending(true);
    const transcript: ChatTranscriptLine[] = messages.map((m) => ({
      role: m.role,
      text: m.text,
    }));

    let ok = false;
    let undelivered = false;
    try {
      const res = await submitChatLead({
        name: leadName.trim(),
        email: leadEmail.trim(),
        query: leadQuery.trim() || firstQuestion,
        transcript,
        sourcePage: typeof window !== "undefined" ? window.location.pathname : "",
        sessionId:
          (typeof window !== "undefined" &&
            sessionStorage.getItem("showroom_session")) ||
          "unknown",
      });
      ok = res.ok;
      undelivered = res.reason === "undelivered";
    } catch {
      undelivered = true;
    }
    setSending(false);

    if (!ok && !undelivered) {
      setGateError("Please check your name and email, then try again.");
      return;
    }

    // Never trap the visitor: unlock the chat either way.
    const firstName = leadName.trim().split(" ")[0];
    setLeadDone(true);
    setGateOpen(false);
    try {
      sessionStorage.setItem(LEAD_KEY, "1");
    } catch {
      // Non fatal.
    }
    setMessages((prev) => [
      ...prev,
      {
        id: makeId(),
        role: "bot",
        text: undelivered
          ? `Thanks ${firstName}. I could not confirm delivery of your details just now, so please email Art directly at ${site.email} to be safe. Meanwhile, ask me anything else.`
          : `Thanks ${firstName}, I have passed your details to Art and he will reply within one business day. Ask me anything else in the meantime, or grab a time on his calendar.`,
        links: undelivered
          ? undefined
          : [{ label: "Book a 30 minute call", href: site.bookingUrl, external: true }],
        chips: ["Show me his best work", "What tools does he use?"],
      },
    ]);
  }

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={() => (open ? setOpen(false) : openPanel())}
        aria-label={open ? "Close chat" : "Open chat with Art's assistant"}
        aria-expanded={open}
        className="fixed bottom-4 right-4 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
      >
        {open ? (
          <X className="size-6" />
        ) : (
          <MessageCircle className="size-6" />
        )}
        {!open && unread > 0 && (
          <>
            <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-red-500 text-[11px] font-bold text-white ring-2 ring-background">
              {unread}
            </span>
            <span
              aria-hidden="true"
              className="absolute inline-flex size-14 animate-ping rounded-full bg-primary opacity-20"
            />
          </>
        )}
      </button>

      {/* Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Chat with Art's assistant"
          className="fixed bottom-20 right-4 z-50 flex h-[min(70vh,32rem)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border bg-background shadow-2xl sm:bottom-24 sm:right-6"
        >
          {/* Header */}
          <div className="flex items-center gap-3 border-b bg-muted/40 px-4 py-3">
            <Logo className="size-8 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Ask about Art&apos;s work</p>
              <p className="flex items-center gap-1.5 truncate text-xs text-muted-foreground">
                <span className="inline-block size-1.5 rounded-full bg-emerald-500" />
                Usually replies within a day
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Thread */}
          <div
            ref={threadRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            aria-live="polite"
          >
            {messages.map((m) => (
              <div key={m.id}>
                <div
                  className={
                    m.role === "user"
                      ? "ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-sm text-primary-foreground"
                      : "mr-auto max-w-[90%] rounded-2xl rounded-bl-sm bg-muted px-3 py-2 text-sm"
                  }
                >
                  {m.text}
                </div>

                {m.links && m.links.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.links.map((l) =>
                      l.external ? (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-lg border border-primary/40 bg-primary/5 px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                        >
                          {l.label}
                        </a>
                      ) : (
                        <Link
                          key={l.href}
                          href={l.href}
                          onClick={() => setOpen(false)}
                          className="rounded-lg border border-primary/40 bg-primary/5 px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                        >
                          {l.label}
                        </Link>
                      )
                    )}
                  </div>
                )}

                {/* Only the newest bot message offers chips, to avoid clutter. */}
                {m.chips &&
                  m.id === messages[messages.length - 1].id &&
                  !gateOpen &&
                  !thinking && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {m.chips.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => send(c)}
                          className="rounded-full border px-3 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            ))}

            {thinking && (
              <div className="mr-auto flex max-w-[90%] items-center gap-1.5 rounded-2xl rounded-bl-sm bg-muted px-3 py-2.5">
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.3s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.15s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60" />
              </div>
            )}

            {/* Soft gate */}
            {gateOpen && !leadDone && (
              <form
                onSubmit={handleGateSubmit}
                // Our own inline messages read better inside the panel than a
                // native browser tooltip, which can land off screen.
                noValidate
                className="rounded-xl border bg-muted/30 p-3"
              >
                <p className="text-sm font-medium">Before we go further</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Tell me who you are and I will make sure Art sees this
                  conversation and follows up personally.
                </p>
                <div className="mt-3 space-y-2">
                  <div className="space-y-1">
                    <Label htmlFor="chat-name" className="text-xs">
                      Full name
                    </Label>
                    <Input
                      id="chat-name"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="Jane Doe"
                      autoComplete="name"
                      className="h-9 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="chat-email" className="text-xs">
                      Email
                    </Label>
                    <Input
                      id="chat-email"
                      type="email"
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                      placeholder="jane@youragency.com"
                      autoComplete="email"
                      className="h-9 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="chat-query" className="text-xs">
                      What are you looking for?
                    </Label>
                    <Input
                      id="chat-query"
                      value={leadQuery}
                      onChange={(e) => setLeadQuery(e.target.value)}
                      placeholder="What you need help with"
                      className="h-9 text-sm"
                    />
                  </div>
                </div>
                {gateError && (
                  <p className="mt-2 text-xs text-red-500">{gateError}</p>
                )}
                <Button
                  type="submit"
                  size="sm"
                  disabled={sending}
                  className="mt-3 w-full"
                >
                  {sending ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Sending
                    </>
                  ) : (
                    "Continue the conversation"
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
            }}
            className="flex items-center gap-2 border-t px-3 py-3"
          >
            <Input
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={
                gateOpen && !leadDone
                  ? "Add your details above to continue"
                  : "Ask about his work, stack, or availability"
              }
              disabled={(gateOpen && !leadDone) || thinking}
              aria-label="Your message"
              className="h-9 flex-1 text-sm"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!draft.trim() || (gateOpen && !leadDone) || thinking}
              aria-label="Send message"
              className="size-9 shrink-0"
            >
              <Send className="size-4" />
            </Button>
          </form>
        </div>
      )}
    </>
  );
}
