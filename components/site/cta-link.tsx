"use client";

import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import type { VariantProps } from "class-variance-authority";

// "Book a call" button that reports cta_clicked before navigating.
export function CtaLink({
  href = "/contact",
  children,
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
      render={<Link href={href} />}
      onClick={() => track("cta_clicked")}
    >
      {children}
    </Button>
  );
}
