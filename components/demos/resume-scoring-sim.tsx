"use client";

import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import { WorkflowCanvas } from "@/components/demos/workflow-canvas";
import type { DemoDefinition, ReplayStep } from "@/lib/demo-types";
import flowSeed from "@/data/seeds/resume-scoring-flow.json";
import sampleResumes from "@/data/seeds/sample-resumes.json";

interface RoleScore {
  role: string;
  score: number;
  why: string;
}

interface SampleResume {
  id: string;
  name: string;
  headline: string;
  fileType: string;
  extractNote: string;
  summary: string;
  scores: RoleScore[];
}

const resumes = sampleResumes as SampleResume[];
const baseFlow = flowSeed as DemoDefinition;

// The extract node's edge/branch is the same every run; only the labels
// change with the file type, mirroring how the real switch routes PDFs,
// Word docs, and scanned images down the right extraction path.
function buildReplay(resume: SampleResume): DemoDefinition {
  const topRole = [...resume.scores].sort((a, b) => b.score - a.score)[0];
  const steps: ReplayStep[] = [
    {
      activeNodeId: "trigger",
      outputText: `New résumé picked up: ${resume.name} (${resume.fileType})`,
      delayMs: 500,
    },
    {
      activeNodeId: "switch",
      edgeId: "e-trigger-switch",
      outputText: `File type detected → ${resume.fileType}`,
      delayMs: 800,
    },
    {
      activeNodeId: "extract",
      edgeId: "e-switch-extract",
      outputText: resume.extractNote,
      delayMs: 900,
    },
    {
      activeNodeId: "score",
      edgeId: "e-extract-score",
      outputText: "Scored against the 8-role rubric — score the skill, not the industry",
      delayMs: 1100,
    },
    {
      activeNodeId: "format",
      edgeId: "e-score-format",
      outputText: `Top match: ${topRole.role} (${topRole.score}/3) · full breakdown built as JSON`,
      delayMs: 900,
    },
    {
      activeNodeId: "upload",
      edgeId: "e-format-upload",
      outputText: `Uploaded "${resume.name} VA Score.txt" to the results folder`,
      delayMs: 800,
    },
    {
      activeNodeId: "drain",
      edgeId: "e-format-drain",
      outputText: "Source résumé moved out of intake — queue self-drains, no repeats",
      delayMs: 700,
    },
  ];
  return { ...baseFlow, steps };
}

const scoreMeta: Record<number, { label: string; bar: string; text: string }> = {
  3: { label: "Strong", bar: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400" },
  2: { label: "Good", bar: "bg-sky-500", text: "text-sky-600 dark:text-sky-400" },
  1: { label: "Partial", bar: "bg-amber-500", text: "text-amber-600 dark:text-amber-400" },
  0: { label: "None", bar: "bg-muted-foreground/30", text: "text-muted-foreground" },
};

function Scorecard({ resume }: { resume: SampleResume }) {
  return (
    <div className="rounded-xl border">
      <div className="border-b bg-muted/30 px-4 py-3">
        <p className="font-mono text-xs text-muted-foreground">
          {resume.name} VA Score.txt
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{resume.summary}</p>
      </div>
      <div className="divide-y">
        {resume.scores.map((s) => {
          const meta = scoreMeta[s.score];
          return (
            <div key={s.role} className="px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold">{s.role}</span>
                <span className={cn("text-xs font-semibold", meta.text)}>
                  {s.score}/3 · {meta.label}
                </span>
              </div>
              <div className="mt-1.5 flex gap-1" aria-hidden="true">
                {[1, 2, 3].map((n) => (
                  <span
                    key={n}
                    className={cn(
                      "h-1.5 flex-1 rounded-full",
                      n <= s.score ? meta.bar : "bg-muted"
                    )}
                  />
                ))}
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">{s.why}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function ResumeScoringSim() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [replay, setReplay] = useState<{
    definition: DemoDefinition;
    key: string;
  } | null>(null);
  const runIdRef = useRef(0);

  const selected = useMemo(
    () => resumes.find((r) => r.id === selectedId) ?? null,
    [selectedId]
  );

  function runResume(resume: SampleResume) {
    track("demo_started", { demoSlug: "resume-scoring", once: true });
    runIdRef.current += 1;
    setSelectedId(resume.id);
    setReplay({
      definition: buildReplay(resume),
      key: `${resume.id}-${runIdRef.current}`,
    });
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border p-4">
        <p className="font-medium">Pick a sample résumé</p>
        <p className="text-xs text-muted-foreground">
          Three real-world shapes — a text PDF, a Word doc, and a scanned photo
          that needs OCR. Watch it run the pipeline, then read the scorecard.
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {resumes.map((resume) => (
            <button
              key={resume.id}
              onClick={() => runResume(resume)}
              className={cn(
                "rounded-lg border px-3 py-2 text-left text-xs transition-colors hover:bg-muted",
                selectedId === resume.id && "border-primary bg-accent"
              )}
            >
              <span className="font-medium">{resume.name}</span>
              <span className="block text-muted-foreground">
                {resume.headline}
              </span>
              <span className="mt-1 block font-mono text-[10px] text-muted-foreground">
                {resume.fileType}
              </span>
            </button>
          ))}
        </div>
      </div>

      {replay && selected ? (
        <div className="space-y-4">
          <WorkflowCanvas
            key={replay.key}
            definition={replay.definition}
            autoPlay
            demoSlug="resume-scoring"
          />
          <Scorecard resume={selected} />
        </div>
      ) : (
        <div className="flex h-48 items-center justify-center rounded-xl border bg-muted/30 text-center text-sm text-muted-foreground">
          Select a résumé to run it through the scoring pipeline.
        </div>
      )}
    </div>
  );
}
