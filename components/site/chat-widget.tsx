"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CalendarDays, MessageCircle, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

  const threadRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // The unread badge appears shortly after load, but only once per session so
  // it does not nag a visitor who already opened the chat.
  useEffect(() => {
    let seen = "0";
    try {
      seen = sessionStorage.getItem(SEEN_KEY) ?? "0";
    } catch {
      // Private mode with storage disabled; fall back to showing it.
    }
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
  }, [messages, thinking]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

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
      setMessages((prev) => [...prev, { id: makeId(), role: "user", text }]);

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
      }, 450);
    },
    [thinking]
  );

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
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
        {!open && unread > 0 && (
          <>
            <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-[var(--butter)] text-[11px] font-bold text-[var(--forest)] ring-2 ring-background">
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
              <p className="truncate text-sm font-semibold">
                Ask about Art&apos;s work
              </p>
              <p className="flex items-center gap-1.5 truncate text-xs text-muted-foreground">
                <span className="inline-block size-1.5 rounded-full bg-primary" />
                Answers instantly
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
          </div>

          {/* Booking is the conversion path, so keep it one tap away at all times. */}
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 border-t bg-muted/30 px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-muted/60"
          >
            <CalendarDays className="size-3.5" />
            Prefer to talk? Book a 30 minute call
          </a>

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
              placeholder="Ask about his work, stack, or availability"
              disabled={thinking}
              aria-label="Your message"
              className="h-9 flex-1 text-sm"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!draft.trim() || thinking}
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
