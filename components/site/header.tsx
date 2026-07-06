import Link from "next/link";
import { Button } from "@/components/ui/button";
import { nav, site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-semibold tracking-tight">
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
          <Button size="sm" nativeButton={false} render={<Link href="/contact" />}>
            Book a call
          </Button>
        </nav>
      </div>
    </header>
  );
}
