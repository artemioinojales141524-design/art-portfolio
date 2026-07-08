import workflows from "@/data/workflows.json";

export interface Workflow {
  id: string;
  display_name: string;
  category: string;
  stack: string[];
  problem: string;
  result: string;
  resultVerified: boolean;
}

// The generalized GHL workflow showcase. Source of truth is data/workflows.json
// (sanitized — real client names live only in the gitignored rename-map.json).
export function getWorkflows(): Workflow[] {
  return workflows as Workflow[];
}

// Categories in the order they should appear as filter chips, derived from the
// data so a new category can never fall out of sync with the cards.
export function getWorkflowCategories(): string[] {
  const seen: string[] = [];
  for (const wf of getWorkflows()) {
    if (!seen.includes(wf.category)) seen.push(wf.category);
  }
  return seen;
}
