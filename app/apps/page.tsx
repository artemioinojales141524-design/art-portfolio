import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { webApps } from "@/lib/apps";

export const metadata: Metadata = {
  title: "Web Apps",
  description:
    "Standalone web applications built from scratch — a POS & inventory system, an auto dashboard generator, and a desktop-OS-style showcase. Launch and drive each one.",
};

export default function AppsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Built from scratch
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Web Apps
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Beyond CRM automation, I build full applications — no platform, no
          builder, just code. Each one below is the real, working app. Click
          Launch and it opens in a new tab; drive it as hard as you like.
        </p>
      </header>

      <div className="mt-12 space-y-6">
        {webApps.map((app) => (
          <article key={app.href} className="rounded-2xl border p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold tracking-tight">
                  {app.name}
                </h2>
                <p className="mt-1 font-medium text-primary">{app.tagline}</p>
              </div>
              <Button
                nativeButton={false}
                render={
                  <a href={app.href} target="_blank" rel="noopener noreferrer" />
                }
                className="rounded-xl"
              >
                Launch app
                <ArrowUpRight className="size-4" />
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{app.body}</p>
            <p className="mt-3 text-sm">
              <span className="font-semibold">Try this:</span>{" "}
              <span className="text-muted-foreground">{app.tryThis}</span>
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {app.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <p className="mt-10 text-sm text-muted-foreground">
        All three run fully in your browser — nothing you type or upload is
        sent to a server, and demo data resets per visitor.
      </p>
    </div>
  );
}
