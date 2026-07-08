import { Button } from "@/components/ui/button";
import { CtaLink } from "@/components/site/cta-link";
import { site } from "@/lib/site";

export function BookingEmbed() {
  if (!site.bookingUrl) {
    return (
      <div className="flex h-48 flex-col items-center justify-center rounded-xl border bg-muted/30 p-6 text-center">
        <p className="font-medium">Booking calendar coming soon</p>
        <p className="mt-1 text-sm text-muted-foreground">
          In the meantime, email{" "}
          <a
            href={`mailto:${site.email}`}
            className="font-medium text-primary underline underline-offset-4"
          >
            {site.email}
          </a>{" "}
          and I&apos;ll send you times.
        </p>
      </div>
    );
  }

  // Google's appointment scheduling pages block iframe embedding, so this
  // opens the real calendar in a new tab instead of embedding it.
  return (
    <div className="flex h-48 flex-col items-center justify-center gap-3 rounded-xl border bg-muted/30 p-6 text-center">
      <p className="font-medium">Pick a time that works for you</p>
      <CtaLink size="lg">
        Open booking calendar
      </CtaLink>
      <Button
        variant="link"
        size="sm"
        nativeButton={false}
        render={<a href={`mailto:${site.email}`} />}
      >
        Or email me directly
      </Button>
    </div>
  );
}
