"use client";

import { useRef, useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import { WorkflowCanvas } from "@/components/demos/workflow-canvas";
import type { DemoDefinition, ReplayStep } from "@/lib/demo-types";
import flowSeed from "@/data/seeds/email-orchestrator-flow.json";
import rulesetSeed from "@/data/seeds/email-ruleset.json";
import sampleEmails from "@/data/seeds/sample-emails.json";

interface Rule {
  intent: string;
  label: string;
  nodeId: string;
  keywords: string[];
  actionText: string;
}

interface SampleEmail {
  id: string;
  from: string;
  subject: string;
  body: string;
}

const rules = rulesetSeed as Rule[];
const baseFlow = flowSeed as DemoDefinition;

interface Classification {
  rule: Rule | null;
  matched: string[];
}

// Simplified mirror of the production Master Keyword Engine: score every
// rule by keyword hits, best score wins, zero hits goes to human review.
function classify(text: string): Classification {
  const haystack = text.toLowerCase();
  let best: Classification = { rule: null, matched: [] };
  for (const rule of rules) {
    const matched = rule.keywords.filter((k) => haystack.includes(k));
    if (matched.length > best.matched.length) {
      best = { rule, matched };
    }
  }
  return best;
}

function buildReplay(subject: string, body: string): DemoDefinition {
  const { rule, matched } = classify(`${subject} ${body}`);
  const routeNodeId = rule ? rule.nodeId : "route-review";
  const routeLabel = rule ? rule.label : "Human review";
  const outcome = rule
    ? rule.actionText
    : "No confident keyword match · queued for a human to read";

  const steps: ReplayStep[] = [
    {
      activeNodeId: "trigger",
      outputText: `Email received: "${subject.slice(0, 60)}"`,
      delayMs: 400,
    },
    {
      activeNodeId: "parse",
      edgeId: "e-trigger-parse",
      outputText: "Parsed sender, subject, and body text",
      delayMs: 700,
    },
    {
      activeNodeId: "classify",
      edgeId: "e-parse-classify",
      outputText: rule
        ? `Intent detected: ${routeLabel} — matched ${matched
            .slice(0, 3)
            .map((m) => `"${m}"`)
            .join(", ")}`
        : "No keyword rule matched with confidence",
      delayMs: 1000,
    },
    {
      activeNodeId: routeNodeId,
      edgeId: `e-classify-${routeNodeId}`,
      outputText: `→ ${outcome}`,
      delayMs: 900,
    },
  ];

  return { ...baseFlow, steps };
}

export default function EmailOrchestratorSim() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [customText, setCustomText] = useState("");
  const [replay, setReplay] = useState<{
    definition: DemoDefinition;
    key: string;
  } | null>(null);

  // Monotonic run counter so re-running the same email remounts the canvas.
  const runIdRef = useRef(0);

  function runPreset(email: SampleEmail) {
    track("demo_started", { demoSlug: "email-orchestrator", once: true });
    runIdRef.current += 1;
    setSelectedId(email.id);
    setReplay({
      definition: buildReplay(email.subject, email.body),
      key: `${email.id}-${runIdRef.current}`,
    });
  }

  function runCustom() {
    if (!customText.trim()) return;
    track("demo_started", { demoSlug: "email-orchestrator", once: true });
    runIdRef.current += 1;
    setSelectedId(null);
    setReplay({
      definition: buildReplay(customText.slice(0, 80), customText),
      key: `custom-${runIdRef.current}`,
    });
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border p-4">
        <p className="font-medium">Pick an inbound email</p>
        <p className="text-xs text-muted-foreground">
          …or write your own below. The keyword engine decides where it goes.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(sampleEmails as SampleEmail[]).map((email) => (
            <button
              key={email.id}
              onClick={() => runPreset(email)}
              className={cn(
                "rounded-lg border px-3 py-2 text-left text-xs transition-colors hover:bg-muted",
                selectedId === email.id && "border-primary bg-accent"
              )}
            >
              <span className="font-medium">{email.subject}</span>
              <span className="block text-muted-foreground">{email.from}</span>
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <Textarea
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            placeholder='Type any email, e.g. "Hi, I need to reschedule my Tuesday shift…"'
            rows={2}
            className="flex-1"
          />
          <Button onClick={runCustom} disabled={!customText.trim()}>
            <Send data-icon="inline-start" />
            Route it
          </Button>
        </div>
      </div>

      {replay ? (
        <WorkflowCanvas
          key={replay.key}
          definition={replay.definition}
          autoPlay
          demoSlug="email-orchestrator"
        />
      ) : (
        <div className="flex h-48 items-center justify-center rounded-xl border bg-muted/30 text-sm text-muted-foreground">
          Select or write an email to watch it flow through the workflow.
        </div>
      )}
    </div>
  );
}
