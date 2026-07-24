import { CtaLink } from "@/components/site/cta-link";

export function CtaBanner({
  heading = "Want a system like this running your agency?",
  body = "Book a 30-minute call. Bring your messiest process, and I'll tell you exactly how I'd automate it.",
}: {
  heading?: string;
  body?: string;
}) {
  return (
    <section className="rounded-xl border bg-accent px-6 py-10 text-center">
      <h2 className="text-2xl font-semibold tracking-tight text-accent-foreground">
        {heading}
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-muted-foreground">{body}</p>
      <CtaLink size="lg" className="mt-6">
        Book a call
      </CtaLink>
    </section>
  );
}
