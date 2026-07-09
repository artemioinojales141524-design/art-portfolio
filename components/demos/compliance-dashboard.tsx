"use client";

import { useMemo, useState } from "react";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ArrowUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
import caregiversSeed from "@/data/seeds/caregivers.json";

interface Cert {
  type: string;
  expiresInDays: number;
}

interface Caregiver {
  id: string;
  name: string;
  role: string;
  certs: Cert[];
}

type Bucket =
  | "compliant"
  | "expiring30"
  | "expiring7"
  | "expiring3"
  | "noncompliant";

const buckets: Record<
  Bucket,
  { label: string; badgeClass: string; color: string }
> = {
  compliant: {
    label: "Compliant",
    badgeClass:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
    color: "#10b981",
  },
  expiring30: {
    label: "Expiring · 30 days",
    badgeClass:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300",
    color: "#eab308",
  },
  expiring7: {
    label: "Expiring · 7 days",
    badgeClass:
      "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
    color: "#f59e0b",
  },
  expiring3: {
    label: "Expiring · 3 days",
    badgeClass:
      "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300",
    color: "#f97316",
  },
  noncompliant: {
    label: "Non-Compliant",
    badgeClass: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
    color: "#ef4444",
  },
};

const bucketOrder: Bucket[] = [
  "noncompliant",
  "expiring3",
  "expiring7",
  "expiring30",
  "compliant",
];

function bucketFor(days: number): Bucket {
  if (days < 0) return "noncompliant";
  if (days <= 3) return "expiring3";
  if (days <= 7) return "expiring7";
  if (days <= 30) return "expiring30";
  return "compliant";
}

function formatDate(daysFromNow: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

interface Row {
  id: string;
  name: string;
  role: string;
  worstCert: Cert;
  bucket: Bucket;
}

type SortKey = "name" | "days" | "status";

function SortButton({
  label,
  k,
  activeKey,
  onToggle,
}: {
  label: string;
  k: SortKey;
  activeKey: SortKey;
  onToggle: (k: SortKey) => void;
}) {
  return (
    <button
      onClick={() => onToggle(k)}
      className={cn(
        "inline-flex items-center gap-1 font-medium hover:text-foreground",
        activeKey === k && "text-foreground"
      )}
    >
      {label}
      <ArrowUpDown className="size-3" />
    </button>
  );
}

export default function ComplianceDashboard() {
  const [sortKey, setSortKey] = useState<SortKey>("days");
  const [sortAsc, setSortAsc] = useState(true);
  const [filter, setFilter] = useState<Bucket | "all">("all");

  const rows: Row[] = useMemo(
    () =>
      (caregiversSeed as Caregiver[]).map((cg) => {
        const worstCert = cg.certs.reduce((worst, c) =>
          c.expiresInDays < worst.expiresInDays ? c : worst
        );
        return {
          id: cg.id,
          name: cg.name,
          role: cg.role,
          worstCert,
          bucket: bucketFor(worstCert.expiresInDays),
        };
      }),
    []
  );

  const counts = useMemo(() => {
    const c = Object.fromEntries(bucketOrder.map((b) => [b, 0])) as Record<
      Bucket,
      number
    >;
    rows.forEach((r) => c[r.bucket]++);
    return c;
  }, [rows]);

  const chartData = bucketOrder
    .map((b) => ({ name: buckets[b].label, value: counts[b], color: buckets[b].color }))
    .filter((d) => d.value > 0);

  const filtered = useMemo(
    () => (filter === "all" ? rows : rows.filter((r) => r.bucket === filter)),
    [rows, filter]
  );

  const sorted = useMemo(() => {
    const copy = [...filtered];
    copy.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "name") cmp = a.name.localeCompare(b.name);
      else if (sortKey === "days")
        cmp = a.worstCert.expiresInDays - b.worstCert.expiresInDays;
      else cmp = bucketOrder.indexOf(a.bucket) - bucketOrder.indexOf(b.bucket);
      return sortAsc ? cmp : -cmp;
    });
    return copy;
  }, [filtered, sortKey, sortAsc]);

  function toggleSort(key: SortKey) {
    track("demo_started", { demoSlug: "compliance-dashboard", once: true });
    if (key === sortKey) setSortAsc((v) => !v);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  }

  function selectFilter(next: Bucket | "all") {
    track("demo_started", { demoSlug: "compliance-dashboard", once: true });
    setFilter((current) => (current === next ? "all" : next));
  }

  return (
    <div className="overflow-hidden rounded-xl border">
      <div className="border-b bg-muted/30 px-4 py-3">
        <p className="font-medium">Caregiver Compliance — Sunrise Home Care</p>
        <p className="text-xs text-muted-foreground">
          Simulated roster · statuses recomputed live from certification dates
        </p>
        <p className="mt-1 text-xs italic text-muted-foreground">
          In production, this dashboard embeds directly inside the GHL dashboard
          menu — no separate login.
        </p>
      </div>

      {/* Status summary cards — click to filter the roster below */}
      <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-6">
        <button
          type="button"
          onClick={() => selectFilter("all")}
          aria-pressed={filter === "all"}
          className={cn(
            "rounded-lg border p-3 text-center transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            filter === "all" && "border-primary ring-2 ring-primary/40"
          )}
        >
          <p className="text-2xl font-semibold">{rows.length}</p>
          <Badge className="mt-1 bg-primary/10 text-foreground">All</Badge>
        </button>
        {bucketOrder.map((b) => (
          <button
            key={b}
            type="button"
            onClick={() => selectFilter(b)}
            aria-pressed={filter === b}
            className={cn(
              "rounded-lg border p-3 text-center transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              filter === b && "border-primary ring-2 ring-primary/40"
            )}
          >
            <p className="text-2xl font-semibold">{counts[b]}</p>
            <Badge className={cn("mt-1", buckets[b].badgeClass)}>
              {buckets[b].label}
            </Badge>
          </button>
        ))}
      </div>

      {/* Donut */}
      <div className="h-64 px-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius="55%"
              outerRadius="85%"
              paddingAngle={2}
              isAnimationActive={false}
            >
              {chartData.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Roster table */}
      <div className="max-h-96 overflow-y-auto border-t">
        <Table>
          <TableHeader className="sticky top-0 bg-background">
            <TableRow>
              <TableHead>
                <SortButton label="Caregiver" k="name" activeKey={sortKey} onToggle={toggleSort} />
              </TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Next expiring cert</TableHead>
              <TableHead>
                <SortButton label="Expires" k="days" activeKey={sortKey} onToggle={toggleSort} />
              </TableHead>
              <TableHead>
                <SortButton label="Status" k="status" activeKey={sortKey} onToggle={toggleSort} />
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sorted.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-8 text-center text-muted-foreground">
                  No caregivers in this status.
                </TableCell>
              </TableRow>
            )}
            {sorted.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-medium">{row.name}</TableCell>
                <TableCell className="text-muted-foreground">
                  {row.role}
                </TableCell>
                <TableCell>{row.worstCert.type}</TableCell>
                <TableCell>
                  {formatDate(row.worstCert.expiresInDays)}
                  <span className="ml-1 text-xs text-muted-foreground">
                    (
                    {row.worstCert.expiresInDays < 0
                      ? `${Math.abs(row.worstCert.expiresInDays)}d overdue`
                      : `${row.worstCert.expiresInDays}d`}
                    )
                  </span>
                </TableCell>
                <TableCell>
                  <Badge className={buckets[row.bucket].badgeClass}>
                    {buckets[row.bucket].label}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
