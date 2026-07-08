"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WorkflowCanvas } from "@/components/demos/workflow-canvas";
import { track } from "@/lib/analytics";
import type { DemoDefinition } from "@/lib/demo-types";

// A single trigger-button workflow demo, modeled on the email orchestrator
// demo. The React Flow canvas only mounts after the button is clicked, so the
// page stays light and nothing heavy runs during SSR.
export function WorkflowDemo({
  title,
  description,
  buttonLabel,
  definition,
  demoSlug,
}: {
  title: string;
  description?: string;
  buttonLabel: string;
  definition: DemoDefinition;
  demoSlug: string;
}) {
  const [runKey, setRunKey] = useState<number | null>(null);
  const runRef = useRef(0);

  function run() {
    track("demo_started", { demoSlug, once: true });
    runRef.current += 1;
    setRunKey(runRef.current);
  }

  return (
    <div className="not-prose space-y-4">
      <div className="rounded-xl border p-4">
        <p className="font-medium">{title}</p>
        {description && (
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        )}
        <div className="mt-3">
          <Button onClick={run}>
            <Play data-icon="inline-start" />
            {runKey ? `${buttonLabel} — run again` : buttonLabel}
          </Button>
        </div>
      </div>

      {runKey ? (
        <WorkflowCanvas
          key={runKey}
          definition={definition}
          autoPlay
          demoSlug={demoSlug}
        />
      ) : (
        <div className="flex h-40 items-center justify-center rounded-xl border bg-muted/30 text-center text-sm text-muted-foreground">
          Click “{buttonLabel}” to run the workflow.
        </div>
      )}
    </div>
  );
}
