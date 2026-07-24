import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CtaLink } from "@/components/site/cta-link";
import { Logo } from "@/components/site/logo";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { nav, site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold tracking-tight"
        >
          <Logo className="size-7 shrink-0" />
          {site.brand}
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          {nav.map((item) => (
            <Button
              key={item.href}
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
              nativeButton={false} render={<Link href={item.href} />}
            >
              {item.label}
            </Button>
          ))}
          <ThemeToggle />
          <CtaLink size="sm">Book a call</CtaLink>
        </nav>
      </div>
    </header>
  );
}
