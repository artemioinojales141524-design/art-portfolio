"use client";

import { WorkflowDemo } from "@/components/demos/workflow-demo";
import { timeTrackerWorkflows } from "@/lib/time-tracker-workflows";

// The three payroll workflows, each an independent trigger-button demo.
// Rendered inside the Employee Time Tracker case study via the MDX component map.
export function TimeTrackerWorkflows() {
  return (
    <div className="not-prose space-y-10">
      {timeTrackerWorkflows.map((wf) => (
        <WorkflowDemo
          key={wf.demoSlug}
          title={wf.title}
          description={wf.description}
          buttonLabel={wf.buttonLabel}
          definition={wf.definition}
          demoSlug={wf.demoSlug}
        />
      ))}
    </div>
  );
}
