"use client";

import { Button, buttonVariants } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import type { VariantProps } from "class-variance-authority";

// "Book a call" button that reports cta_clicked, then opens the booking
// calendar directly in a new tab. Site-wide brand color — every CTA using
// this component shares the same blue outline theme regardless of size.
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
        "border-[rgba(62,186,244,0.5)] bg-transparent font-semibold text-[#3ebaf4] hover:bg-[rgba(62,186,244,0.1)]",
        className
      )}
    >
      {children}
    </Button>
  );
}
