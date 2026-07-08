"use client";

import { useState } from "react";
import { RotateCw, Undo2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { categoryStyle } from "@/lib/workflow-ui";
import type { Workflow } from "@/lib/workflows";

// A single workflow flip card. Click or Enter/Space flips it; the front shows
// the generalized name + category + stack, the back shows Problem / Result.
export function FlipCard({ wf }: { wf: Workflow }) {
  const [flipped, setFlipped] = useState(false);
  const cat = categoryStyle(wf.category);

  function toggle() {
    setFlipped((f) => !f);
  }

  return (
    <div
      className="flip-scene h-64"
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`${wf.display_name}. Press to ${flipped ? "hide" : "show"} problem and result.`}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
    >
      <div
        className={cn(
          "flip-inner group rounded-xl outline-none",
          "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          flipped && "is-flipped",
        )}
      >
        {/* FRONT */}
        <div className="flip-face flip-face-front cursor-pointer rounded-xl border bg-card p-5 shadow-xs transition-shadow group-hover:shadow-md">
          <div className="flex items-center justify-between gap-2">
            <span
              className={cn(
                "inline-flex w-fit items-center rounded-full border px-2 py-0.5 text-[11px] font-medium",
                cat.chip,
              )}
            >
              {wf.category}
            </span>
            <RotateCw className="size-3.5 shrink-0 text-muted-foreground/60 transition-colors group-hover:text-muted-foreground" />
          </div>

          <h3 className="mt-3 text-pretty text-base font-semibold leading-snug tracking-tight">
            {wf.display_name}
          </h3>

          <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
            {wf.stack.map((s) => (
              <span
                key={s}
                className="inline-flex items-center rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground"
              >
                {s}
              </span>
            ))}
          </div>

          <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground/70">
            Click to flip <RotateCw className="size-3" />
          </span>
        </div>

        {/* BACK */}
        <div className="flip-face flip-face-back cursor-pointer overflow-y-auto rounded-xl border bg-card p-5 shadow-xs">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              Problem
            </p>
            <p className="mt-1 text-[13px] leading-snug text-foreground/90">
              {wf.problem}
            </p>
          </div>

          <div className="mt-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              Result
            </p>
            <p className="mt-1 text-[13px] leading-snug text-foreground/90">
              {wf.result}
            </p>
          </div>

          <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[11px] font-medium text-muted-foreground/70">
            <Undo2 className="size-3" /> Flip back
          </span>
        </div>
      </div>
    </div>
  );
}
