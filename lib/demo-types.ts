// Shared types for replayable demo definitions. Mirrors the
// demo_definitions.definition JSONB shape in Supabase.

export type WorkflowNodeKind = "trigger" | "action" | "condition" | "error";

export interface WorkflowNodeDef {
  id: string;
  label: string;
  sublabel?: string;
  kind: WorkflowNodeKind;
  x: number;
  y: number;
}

export interface WorkflowEdgeDef {
  id: string;
  source: string;
  target: string;
  label?: string;
}

export interface ReplayStep {
  activeNodeId: string;
  edgeId?: string;
  outputText: string;
  delayMs: number;
}

export interface DemoDefinition {
  nodes: WorkflowNodeDef[];
  edges: WorkflowEdgeDef[];
  steps: ReplayStep[];
}
