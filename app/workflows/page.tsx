import type { Metadata } from "next";
import s from "@/components/showcase/showcase.module.css";
import { CtaBanner } from "@/components/site/cta-banner";
import { WorkflowLibrary } from "@/components/site/workflow-library";
import { getWorkflowGroups } from "@/lib/workflow-library";
import { getWorkflows } from "@/lib/workflows";

export const metadata: Metadata = {
  title: "GHL Workflows",
  description:
    "Automation workflows built in and around GoHighLevel for leads, phone calls, hiring, compliance and support. Open one to see what starts it, each step and the result.",
};

export default function WorkflowsPage() {
  return (
    <div className={`${s.page} ${s.in} py-16`}>
      <h1>Workflows</h1>
      <p className="mt-4 max-w-xl">
        {getWorkflows().length} automations, almost all in HighLevel. Open one
        to watch its steps run. Client names are removed.
      </p>
      <WorkflowLibrary groups={getWorkflowGroups()} />
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
