import Link from "next/link";
import { gmailCompose, nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row">
        <div className="space-y-1 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {site.name} · {site.brand}
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:justify-start">
            <span>CRM, Automation &amp; AI Specialist</span>
            <span aria-hidden="true">·</span>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={gmailCompose("Inquiry - Art Inojales")}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              Email
            </a>
          </p>
        </div>
        <nav className="flex items-center gap-4">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
