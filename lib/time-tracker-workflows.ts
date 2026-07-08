import type { DemoDefinition } from "@/lib/demo-types";

// Simplified, replayable mirrors of the three production n8n workflows behind
// the Employee Time Tracker & Payroll system. Each is a prototype: the logic
// and routing match the real build, the data is illustrative. One trigger
// button per workflow kicks off the animated replay (see WorkflowDemo).
export interface NamedWorkflow {
  demoSlug: string;
  title: string;
  description: string;
  buttonLabel: string;
  definition: DemoDefinition;
}

export const timeTrackerWorkflows: NamedWorkflow[] = [
  {
    demoSlug: "tt-wf1-ot-timeoff",
    title: "WF-1 · Overtime & Time-Off Request",
    description:
      "The full lifecycle of a VA overtime or time-off request — from form submission to client approval and recordkeeping.",
    buttonLabel: "Form submitted",
    definition: {
      nodes: [
        { id: "trigger", label: "VA Request Form", sublabel: "Form submitted", kind: "trigger", x: 0, y: 110 },
        { id: "prep", label: "Prepare Request Data", sublabel: "Generate request ID", kind: "action", x: 230, y: 110 },
        { id: "email", label: "Email Client for Approval", sublabel: "Approve / deny links", kind: "action", x: 460, y: 0 },
        { id: "notify", label: "Notify Admins", sublabel: "New request alert", kind: "action", x: 460, y: 220 },
        { id: "cond", label: "OT or Time Off?", sublabel: "Branch on request type", kind: "condition", x: 690, y: 110 },
        { id: "ot", label: "Log to OT Requests Sheet", sublabel: "append: sheet", kind: "action", x: 920, y: 0 },
        { id: "timeoff", label: "Log to Time-Off Sheet", sublabel: "append: sheet", kind: "action", x: 920, y: 220 },
      ],
      edges: [
        { id: "e-trigger-prep", source: "trigger", target: "prep" },
        { id: "e-prep-email", source: "prep", target: "email" },
        { id: "e-prep-notify", source: "prep", target: "notify" },
        { id: "e-prep-cond", source: "prep", target: "cond" },
        { id: "e-cond-ot", source: "cond", target: "ot", label: "Overtime" },
        { id: "e-cond-timeoff", source: "cond", target: "timeoff", label: "Time off" },
      ],
      steps: [
        { activeNodeId: "trigger", outputText: "Overtime / time-off form submitted by VA", delayMs: 400 },
        { activeNodeId: "prep", edgeId: "e-trigger-prep", outputText: "Prepared request data · generated request ID", delayMs: 700 },
        { activeNodeId: "email", edgeId: "e-prep-email", outputText: "Emailed client approve / deny links", delayMs: 800 },
        { activeNodeId: "notify", edgeId: "e-prep-notify", outputText: "Notified admin team of the new request", delayMs: 700 },
        { activeNodeId: "cond", edgeId: "e-prep-cond", outputText: "Request type detected: Overtime", delayMs: 800 },
        { activeNodeId: "ot", edgeId: "e-cond-ot", outputText: "→ Logged to OT Requests sheet · awaiting client decision", delayMs: 900 },
      ],
    },
  },
  {
    demoSlug: "tt-wf2-dispute-notify",
    title: "WF-2 · VA Notification for Edit Requests / Disputes",
    description:
      "Every pay-period cut-off, VAs are automatically notified to review timesheets and raise disputes before payroll runs.",
    buttonLabel: "Run Today",
    definition: {
      nodes: [
        { id: "trigger", label: "Schedule Trigger", sublabel: "Runs Monday 8 AM", kind: "trigger", x: 0, y: 110 },
        { id: "calc", label: "Calculate Pay Period", sublabel: "From anchor date", kind: "action", x: 230, y: 110 },
        { id: "notifyday", label: "Is Notify Day?", sublabel: "Gate on cut-off Monday", kind: "condition", x: 460, y: 110 },
        { id: "skip", label: "Skip", sublabel: "Not a notify day", kind: "error", x: 690, y: 230 },
        { id: "getrows", label: "Get Timesheet Rows", sublabel: "read: sheet", kind: "action", x: 690, y: 0 },
        { id: "valist", label: "Build VA List", sublabel: "Merge pay-period data", kind: "action", x: 920, y: 0 },
        { id: "loop", label: "Loop — One VA at a Time", sublabel: "SplitInBatches", kind: "action", x: 1150, y: 0 },
        { id: "send", label: "Send Review Email to VA", sublabel: "send: message", kind: "action", x: 1380, y: 0 },
      ],
      edges: [
        { id: "e-trigger-calc", source: "trigger", target: "calc" },
        { id: "e-calc-notifyday", source: "calc", target: "notifyday" },
        { id: "e-notifyday-getrows", source: "notifyday", target: "getrows", label: "true" },
        { id: "e-notifyday-skip", source: "notifyday", target: "skip", label: "false" },
        { id: "e-getrows-valist", source: "getrows", target: "valist" },
        { id: "e-valist-loop", source: "valist", target: "loop" },
        { id: "e-loop-send", source: "loop", target: "send" },
      ],
      steps: [
        { activeNodeId: "trigger", outputText: "Triggered — checking today's date", delayMs: 400 },
        { activeNodeId: "calc", edgeId: "e-trigger-calc", outputText: "Calculated current pay period from anchor date", delayMs: 800 },
        { activeNodeId: "notifyday", edgeId: "e-calc-notifyday", outputText: "Cut-off Monday reached · notify day = true", delayMs: 800 },
        { activeNodeId: "getrows", edgeId: "e-notifyday-getrows", outputText: "Pulled timesheet rows from Google Sheets", delayMs: 700 },
        { activeNodeId: "valist", edgeId: "e-getrows-valist", outputText: "Built VA list · merged pay-period data", delayMs: 700 },
        { activeNodeId: "loop", edgeId: "e-valist-loop", outputText: "Looping through VAs one at a time", delayMs: 700 },
        { activeNodeId: "send", edgeId: "e-loop-send", outputText: "→ Sent timesheet-review email · dispute deadline 12:00 NN", delayMs: 900 },
      ],
    },
  },
  {
    demoSlug: "tt-wf3-paystub-upload",
    title: "WF-3 · Paystub Email & Google Drive Upload",
    description:
      "On payday, each VA's timesheet is exported as a PDF, emailed to them, and filed to their Google Drive folder.",
    buttonLabel: "Run Today is payday",
    definition: {
      nodes: [
        { id: "trigger", label: "Schedule Trigger", sublabel: "Every 2 weeks · payday", kind: "trigger", x: 0, y: 110 },
        { id: "getrows", label: "Get VA Roster", sublabel: "read: sheet", kind: "action", x: 230, y: 110 },
        { id: "code", label: "Match Date to Pay Period", sublabel: "Code in JavaScript", kind: "action", x: 460, y: 110 },
        { id: "export", label: "Export Timesheet as PDF", sublabel: "HTTP request", kind: "action", x: 690, y: 110 },
        { id: "cond", label: "Live or Test Mode?", sublabel: "Route on flag", kind: "condition", x: 920, y: 110 },
        { id: "admin", label: "Send Admin Test Copy", sublabel: "send: message", kind: "action", x: 1150, y: 230 },
        { id: "vaemail", label: "Email Paystub to VA", sublabel: "send: message", kind: "action", x: 1150, y: 0 },
        { id: "upload", label: "Upload PDF to Google Drive", sublabel: "upload: file", kind: "action", x: 1380, y: 0 },
      ],
      edges: [
        { id: "e-trigger-getrows", source: "trigger", target: "getrows" },
        { id: "e-getrows-code", source: "getrows", target: "code" },
        { id: "e-code-export", source: "code", target: "export" },
        { id: "e-export-cond", source: "export", target: "cond" },
        { id: "e-cond-vaemail", source: "cond", target: "vaemail", label: "live" },
        { id: "e-cond-admin", source: "cond", target: "admin", label: "test" },
        { id: "e-vaemail-upload", source: "vaemail", target: "upload" },
      ],
      steps: [
        { activeNodeId: "trigger", outputText: "Payday check — is today a pay date?", delayMs: 400 },
        { activeNodeId: "getrows", edgeId: "e-trigger-getrows", outputText: "Read VA roster · name, email, sheet ID, folder ID", delayMs: 800 },
        { activeNodeId: "code", edgeId: "e-getrows-code", outputText: "Matched today to pay period · built export URL per VA", delayMs: 800 },
        { activeNodeId: "export", edgeId: "e-code-export", outputText: "Exported timesheet tab as PDF", delayMs: 800 },
        { activeNodeId: "cond", edgeId: "e-export-cond", outputText: "Live mode · sending to VAs", delayMs: 700 },
        { activeNodeId: "vaemail", edgeId: "e-cond-vaemail", outputText: "Emailed paystub PDF to the VA", delayMs: 800 },
        { activeNodeId: "upload", edgeId: "e-vaemail-upload", outputText: "→ Uploaded PDF to the VA's Google Drive folder", delayMs: 900 },
      ],
    },
  },
];
