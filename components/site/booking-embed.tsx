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

  return (
    <iframe
      src={site.bookingUrl}
      title="Book a call"
      className="h-[640px] w-full rounded-xl border"
      loading="lazy"
    />
  );
}
