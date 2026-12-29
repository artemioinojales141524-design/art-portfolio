"use client";

import { Button, buttonVariants } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import type { VariantProps } from "class-variance-authority";

// "Book a call" button that reports cta_clicked, then opens the booking
// calendar directly in a new tab. Site-wide brand color — every CTA using
// this component shares the same butter button regardless of size.
export function CtaLink({
  href = site.bookingUrl,
  children,
  className,
  ...variantProps
}: {
  href?: string;
  children: React.ReactNode;
  className?: string;
} & VariantProps<typeof buttonVariants>) {
  return (
    <Button
      {...variantProps}
      nativeButton={false}
      render={<a href={href} target="_blank" rel="noopener noreferrer" />}
      onClick={() => track("cta_clicked")}
      className={cn(
        "bg-[var(--butter)] font-semibold text-[var(--forest)] hover:bg-[var(--butter)] hover:underline hover:underline-offset-4",
        className
      )}
    >
      {children}
    </Button>
  );
}
