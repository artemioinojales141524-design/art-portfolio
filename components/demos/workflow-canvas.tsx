"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Background,
  Handle,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import type { DemoDefinition, WorkflowNodeKind } from "@/lib/demo-types";

type NodeState = "idle" | "active" | "visited";

type WfNode = Node<{
  label: string;
  sublabel?: string;
  kind: WorkflowNodeKind;
  state: NodeState;
}>;

// Mirrors n8n's visual language (color per node role) without its assets.
const kindStyles: Record<WorkflowNodeKind, string> = {
  trigger: "border-emerald-500/60 bg-emerald-50 dark:bg-emerald-950/60",
  action: "border-sky-500/60 bg-sky-50 dark:bg-sky-950/60",
  condition: "border-amber-500/60 bg-amber-50 dark:bg-amber-950/60",
  error: "border-red-500/60 bg-red-50 dark:bg-red-950/60",
};

const kindDots: Record<WorkflowNodeKind, string> = {
  trigger: "bg-emerald-500",
  action: "bg-sky-500",
  condition: "bg-amber-500",
  error: "bg-red-500",
};

function WorkflowNode({ data }: NodeProps<WfNode>) {
  return (
    <div
      className={cn(
        "w-44 rounded-lg border-2 px-3 py-2 text-left shadow-sm transition-all",
        kindStyles[data.kind],
        data.state === "active" &&
          "scale-105 ring-4 ring-primary/40 border-primary",
        data.state === "idle" && "opacity-70"
      )}
    >
      <Handle type="target" position={Position.Left} className="!bg-muted-foreground" />
      <div className="flex items-center gap-2">
        <span className={cn("size-2 shrink-0 rounded-full", kindDots[data.kind])} />
        <p className="text-xs font-semibold leading-tight">{data.label}</p>
      </div>
      {data.sublabel && (
        <p className="mt-1 text-[10px] leading-tight text-muted-foreground">
          {data.sublabel}
        </p>
      )}
      <Handle type="source" position={Position.Right} className="!bg-muted-foreground" />
    </div>
  );
}

const nodeTypes = { wf: WorkflowNode };

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isMobile;
}

export function WorkflowCanvas({
  definition,
  autoPlay = false,
  heightClass = "h-105",
  demoSlug,
}: {
  definition: DemoDefinition;
  autoPlay?: boolean;
  heightClass?: string;
  demoSlug?: string;
}) {
  const { nodes: nodeDefs, edges: edgeDefs, steps } = definition;
  // -1 = not started; otherwise index of the last executed step.
  const [stepIndex, setStepIndex] = useState(-1);
  const [playing, setPlaying] = useState(autoPlay);
  const isMobile = useIsMobile();
  const outputRef = useRef<HTMLDivElement>(null);

  const finished = stepIndex >= steps.length - 1;
  // `playing` stays true when the replay runs out; `running` is the truth.
  const running = playing && !finished;

  // Deterministic replay: advance to the next step after its fixed delay.
  useEffect(() => {
    if (!playing || stepIndex >= steps.length - 1) return;
    const next = steps[stepIndex + 1];
    const t = setTimeout(() => setStepIndex((i) => i + 1), next.delayMs);
    return () => clearTimeout(t);
  }, [playing, stepIndex, steps]);

  useEffect(() => {
    if (playing && stepIndex >= steps.length - 1 && demoSlug) {
      track("demo_completed", { demoSlug, once: true });
    }
  }, [playing, stepIndex, steps, demoSlug]);

  useEffect(() => {
    outputRef.current?.scrollTo({ top: outputRef.current.scrollHeight });
  }, [stepIndex]);

  const activeNodeId = stepIndex >= 0 ? steps[stepIndex].activeNodeId : null;
  const visited = useMemo(() => {
    const nodeIds = new Set<string>();
    const edgeIds = new Set<string>();
    for (let i = 0; i <= stepIndex; i++) {
      nodeIds.add(steps[i].activeNodeId);
      if (steps[i].edgeId) edgeIds.add(steps[i].edgeId!);
    }
    return { nodeIds, edgeIds };
  }, [stepIndex, steps]);

  const nodes: WfNode[] = useMemo(() => {
    // Below 768px, collapse the left-to-right canvas into a single column.
    const ordered = [...nodeDefs].sort((a, b) => a.x - b.x || a.y - b.y);
    return nodeDefs.map((def) => {
      const position = isMobile
        ? { x: 0, y: ordered.indexOf(def) * 100 }
        : { x: def.x, y: def.y };
      return {
        id: def.id,
        type: "wf" as const,
        position,
        draggable: false,
        connectable: false,
        selectable: false,
        data: {
          label: def.label,
          sublabel: def.sublabel,
          kind: def.kind,
          state:
            def.id === activeNodeId
              ? ("active" as const)
              : visited.nodeIds.has(def.id)
                ? ("visited" as const)
                : ("idle" as const),
        },
      };
    });
  }, [nodeDefs, activeNodeId, visited, isMobile]);

  const edges: Edge[] = useMemo(
    () =>
      edgeDefs.map((def) => {
        const traversed = visited.edgeIds.has(def.id);
        return {
          id: def.id,
          source: def.source,
          target: def.target,
          label: def.label,
          type: "smoothstep",
          animated: traversed,
          style: traversed
            ? { stroke: "var(--primary)", strokeWidth: 2 }
            : { stroke: "var(--border)", strokeWidth: 1.5 },
        };
      }),
    [edgeDefs, visited]
  );

  function handlePlayPause() {
    if (running) {
      setPlaying(false);
    } else {
      if (finished) setStepIndex(-1);
      setPlaying(true);
      if (demoSlug) track("demo_started", { demoSlug, once: true });
    }
  }

  function handleRestart() {
    setStepIndex(-1);
    setPlaying(true);
  }

  return (
    <div className="overflow-hidden rounded-xl border">
      <div className="flex items-center gap-2 border-b bg-muted/30 px-3 py-2">
        <Button size="sm" variant="outline" onClick={handlePlayPause}>
          {running ? (
            <Pause data-icon="inline-start" />
          ) : (
            <Play data-icon="inline-start" />
          )}
          {running ? "Pause" : finished ? "Replay" : "Play"}
        </Button>
        <Button size="sm" variant="ghost" onClick={handleRestart}>
          <RotateCcw data-icon="inline-start" />
          Restart
        </Button>
        <span className="ml-auto text-xs text-muted-foreground">
          Step {Math.max(stepIndex + 1, 0)} / {steps.length}
        </span>
      </div>

      <div className={cn("w-full", heightClass)}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.3}
          zoomOnScroll={false}
          preventScrolling={false}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
        >
          <Background gap={16} />
        </ReactFlow>
      </div>

      <div
        ref={outputRef}
        className="h-28 overflow-y-auto border-t bg-muted/30 p-3 font-mono text-xs"
        aria-live="polite"
      >
        {stepIndex < 0 ? (
          <p className="text-muted-foreground">
            Press play to run the workflow.
          </p>
        ) : (
          steps.slice(0, stepIndex + 1).map((step, i) => (
            <p key={i} className={cn(i === stepIndex && "font-semibold")}>
              <span className="text-muted-foreground">{i + 1}.</span>{" "}
              {step.outputText}
            </p>
          ))
        )}
      </div>
    </div>
  );
}
