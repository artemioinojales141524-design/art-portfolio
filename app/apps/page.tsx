import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { webApps } from "@/lib/apps";

export const metadata: Metadata = {
  title: "Web Apps",
  description:
    "Standalone web applications built from scratch: a POS & inventory system, an auto dashboard generator, a desktop-OS-style showcase, and a multi-tenant clinic management SaaS. Launch and drive each one.",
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
          Beyond CRM automation, I build full applications, no platform, no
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
              {app.external === false ? (
                <Button
                  nativeButton={false}
                  render={<Link href={app.href} />}
                  className="rounded-xl"
                >
                  See how it works
                  <ArrowRight className="size-4" />
                </Button>
              ) : (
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
              )}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{app.body}</p>
            {app.tryThis && (
              <p className="mt-3 text-sm">
                <span className="font-semibold">Try this:</span>{" "}
                <span className="text-muted-foreground">{app.tryThis}</span>
              </p>
            )}
            {app.note && (
              <p className="mt-3 text-sm italic text-muted-foreground">
                {app.note}
              </p>
            )}
            {app.credentials && (
              <div className="mt-3 rounded-lg border bg-muted/40 p-3 text-sm">
                <span className="font-semibold">Demo login:</span>{" "}
                <code className="rounded bg-background px-1.5 py-0.5">
                  {app.credentials.email}
                </code>{" "}
                /{" "}
                <code className="rounded bg-background px-1.5 py-0.5">
                  {app.credentials.password}
                </code>
              </div>
            )}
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
        Poultry POS, MidasBoard, and Automation OS run fully in your browser,
        nothing you type or upload is sent to a server. ClinicFlow is a real
        multi-tenant application with its own live database; the demo account
        above is pre-loaded with fully synthetic data.
      </p>
    </div>
  );
}
