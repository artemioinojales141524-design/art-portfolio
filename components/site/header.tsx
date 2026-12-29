import Link from "next/link";
import { CtaLink } from "@/components/site/cta-link";
import { Logo } from "@/components/site/logo";
import { headerNav, site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--forest)] text-white">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-6 px-[max(5vw,16px)] py-3 md:flex-nowrap">
        <Link
          href="/"
          className="mr-auto flex items-center whitespace-nowrap gap-2.5 text-xl font-bold tracking-tight"
        >
          <Logo className="size-8 shrink-0" />
          {site.name}
        </Link>
        <nav
          aria-label="Main"
          className="order-3 flex w-full justify-between gap-3 text-[15px] md:order-none md:w-auto md:gap-6 md:text-base"
        >
          {headerNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-2.5 whitespace-nowrap underline-offset-[5px] hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <CtaLink className="h-11 rounded-[4px] px-4 text-base">
            Book a call
          </CtaLink>
        </div>
      </div>
    </header>
  );
}
