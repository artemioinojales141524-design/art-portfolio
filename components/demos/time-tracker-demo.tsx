"use client";

import { useEffect, useMemo, useState } from "react";
import { Coffee, FastForward, LogIn, LogOut, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import timesheetSeed from "@/data/seeds/timesheet-rows.json";

// The state machine from the production tracker. Illegal transitions
// (double punch, punch-out during break, break before punch-in) simply
// don't exist as enabled buttons.
type TrackerState = "idle" | "clocked_in" | "on_break" | "clocked_out";

interface SeedRow {
  dayOffset: number;
  clockIn: string;
  clockOut: string;
  breakMins: number;
}

interface SessionRow {
  id: string;
  dateLabel: string;
  clockIn: string;
  clockOut: string;
  breakMins: number;
  netMins: number;
}

const stateLabels: Record<TrackerState, { label: string; className: string }> = {
  idle: { label: "Not clocked in", className: "bg-muted text-muted-foreground" },
  clocked_in: {
    label: "Clocked in",
    className:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  },
  on_break: {
    label: "On break",
    className:
      "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  },
  clocked_out: {
    label: "Clocked out",
    className: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300",
  },
};

function hhmm(date: Date): string {
  return date.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function dayLabel(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

function minutesBetween(a: string, b: string): number {
  const [ah, am] = a.split(":").map(Number);
  const [bh, bm] = b.split(":").map(Number);
  return bh * 60 + bm - (ah * 60 + am);
}

function formatMins(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = Math.round(mins % 60);
  return `${h}h ${String(m).padStart(2, "0")}m`;
}

const seedRows: SessionRow[] = (timesheetSeed as SeedRow[]).map((row, i) => {
  const gross = minutesBetween(row.clockIn, row.clockOut);
  return {
    id: `seed-${i}`,
    dateLabel: dayLabel(row.dayOffset),
    clockIn: row.clockIn,
    clockOut: row.clockOut,
    breakMins: row.breakMins,
    netMins: gross - row.breakMins,
  };
});

export default function TimeTrackerDemo() {
  const [state, setState] = useState<TrackerState>("idle");
  // Virtual clock: real time + fast-forward offset, so visitors can see
  // hours accumulate without waiting.
  const [offsetMs, setOffsetMs] = useState(0);
  const [clockInAt, setClockInAt] = useState<number | null>(null);
  const [breakStartAt, setBreakStartAt] = useState<number | null>(null);
  const [breakMs, setBreakMs] = useState(0);
  const [rows, setRows] = useState<SessionRow[]>(seedRows);
  const [lastAction, setLastAction] = useState("Ready when you are.");
  // Wall-clock time as state so render stays pure; updated by a 1s ticker.
  const [nowRealMs, setNowRealMs] = useState(0);

  const now = nowRealMs + offsetMs;

  useEffect(() => {
    const update = () => setNowRealMs(Date.now());
    const t0 = setTimeout(update, 0);
    const t = setInterval(update, 1000);
    return () => {
      clearTimeout(t0);
      clearInterval(t);
    };
  }, []);

  function punchIn() {
    track("demo_started", { demoSlug: "time-tracker", once: true });
    setClockInAt(now);
    setBreakMs(0);
    setBreakStartAt(null);
    setState("clocked_in");
    setLastAction(`Punched in at ${hhmm(new Date(now))}.`);
  }

  function startBreak() {
    setBreakStartAt(now);
    setState("on_break");
    setLastAction(`Break started at ${hhmm(new Date(now))}. Punch-out is locked until you end it.`);
  }

  function endBreak() {
    if (breakStartAt !== null) setBreakMs((v) => v + (now - breakStartAt));
    setBreakStartAt(null);
    setState("clocked_in");
    setLastAction(`Back from break at ${hhmm(new Date(now))}.`);
  }

  function punchOut() {
    if (clockInAt === null) return;
    track("demo_completed", { demoSlug: "time-tracker", once: true });
    const grossMins = (now - clockInAt) / 60000;
    const breakMins = breakMs / 60000;
    setRows((prev) => [
      ...prev,
      {
        id: `live-${Date.now()}`,
        dateLabel: dayLabel(0),
        clockIn: hhmm(new Date(clockInAt)),
        clockOut: hhmm(new Date(now)),
        breakMins: Math.round(breakMins),
        netMins: Math.round(grossMins - breakMins),
      },
    ]);
    setState("clocked_out");
    setLastAction(
      `Punched out at ${hhmm(new Date(now))}. Timesheet row written, no manual math.`
    );
  }

  function reset() {
    setState("idle");
    setClockInAt(null);
    setBreakStartAt(null);
    setBreakMs(0);
    setOffsetMs(0);
    setLastAction("Ready for another session.");
  }

  const liveBreakMs =
    breakMs + (breakStartAt !== null ? now - breakStartAt : 0);
  const liveGrossMs = clockInAt !== null ? now - clockInAt : 0;
  const liveNetMs = Math.max(liveGrossMs - liveBreakMs, 0);

  const totalNet = useMemo(
    () => rows.reduce((sum, r) => sum + r.netMins, 0),
    [rows]
  );

  const active = state === "clocked_in" || state === "on_break";

  return (
    <div className="overflow-hidden rounded-xl border">
      <div className="border-b bg-muted/30 px-4 py-3">
        <p className="font-medium">VA Time Tracker</p>
        <p className="text-xs text-muted-foreground">
          A state machine that makes invalid punches impossible, so try it.
        </p>
      </div>

      <div className="grid gap-4 p-4 md:grid-cols-2">
        {/* Punch panel */}
        <div className="rounded-lg border p-4">
          <div className="flex items-center justify-between">
            <Badge className={stateLabels[state].className}>
              {stateLabels[state].label}
            </Badge>
            <span className="font-mono text-sm text-muted-foreground">
              {nowRealMs === 0 ? "--:--" : hhmm(new Date(now))}
              {offsetMs > 0 && " (fast-forwarded)"}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button
              onClick={punchIn}
              disabled={state !== "idle" && state !== "clocked_out"}
            >
              <LogIn data-icon="inline-start" />
              Punch in
            </Button>
            <Button
              variant="outline"
              onClick={state === "on_break" ? endBreak : startBreak}
              disabled={!active}
            >
              <Coffee data-icon="inline-start" />
              {state === "on_break" ? "End break" : "Start break"}
            </Button>
            <Button
              variant="outline"
              onClick={punchOut}
              disabled={state !== "clocked_in"}
            >
              <LogOut data-icon="inline-start" />
              Punch out
            </Button>
            <Button
              variant="ghost"
              onClick={() => setOffsetMs((v) => v + 60 * 60 * 1000)}
              disabled={!active}
            >
              <FastForward data-icon="inline-start" />
              +1 hour
            </Button>
          </div>

          {state === "on_break" && (
            <p className="mt-2 text-xs text-amber-600 dark:text-amber-400">
              Punch-out is disabled during a break, so end the break first.
            </p>
          )}

          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-md bg-muted/50 p-2">
              <p className="font-mono text-sm font-semibold">
                {active ? formatMins(liveGrossMs / 60000) : "—"}
              </p>
              <p className="text-[10px] text-muted-foreground">Elapsed</p>
            </div>
            <div className="rounded-md bg-muted/50 p-2">
              <p className="font-mono text-sm font-semibold">
                {active ? formatMins(liveBreakMs / 60000) : "—"}
              </p>
              <p className="text-[10px] text-muted-foreground">Break</p>
            </div>
            <div className="rounded-md bg-muted/50 p-2">
              <p className="font-mono text-sm font-semibold text-primary">
                {active ? formatMins(liveNetMs / 60000) : "—"}
              </p>
              <p className="text-[10px] text-muted-foreground">Payable</p>
            </div>
          </div>

          <p className="mt-4 text-xs text-muted-foreground">{lastAction}</p>

          {state === "clocked_out" && (
            <Button variant="ghost" size="sm" className="mt-2" onClick={reset}>
              <Play data-icon="inline-start" />
              Start a new session
            </Button>
          )}
        </div>

        {/* Timesheet */}
        <div className="rounded-lg border">
          <div className="flex items-center justify-between border-b px-3 py-2">
            <p className="text-sm font-medium">Timesheet</p>
            <p className="text-xs text-muted-foreground">
              Payable total:{" "}
              <span className="font-mono font-semibold text-foreground">
                {formatMins(totalNet)}
              </span>
            </p>
          </div>
          <div className="max-h-72 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>In</TableHead>
                  <TableHead>Out</TableHead>
                  <TableHead>Break</TableHead>
                  <TableHead className="text-right">Payable</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow
                    key={row.id}
                    className={cn(row.id.startsWith("live-") && "bg-accent/50")}
                  >
                    <TableCell>{row.dateLabel}</TableCell>
                    <TableCell className="font-mono text-xs">
                      {row.clockIn}
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      {row.clockOut}
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      {row.breakMins}m
                    </TableCell>
                    <TableCell className="text-right font-mono text-xs font-semibold">
                      {formatMins(row.netMins)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
}
