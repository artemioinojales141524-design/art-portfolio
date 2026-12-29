import Link from "next/link";
import { gmailCompose, nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/70 bg-[var(--forest)] text-white">
      <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-6 px-[max(5vw,16px)] pt-9 pb-24 text-[15px] md:flex-row">
        <div className="space-y-1">
          <p>
            © {new Date().getFullYear()} {site.name} · {site.brand}
          </p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>CRM, Automation &amp; AI Specialist</span>
            <span aria-hidden="true">·</span>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={gmailCompose("Inquiry - Art Inojales")}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              Email
            </a>
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="underline-offset-4 hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
