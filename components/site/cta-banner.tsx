import { CtaLink } from "@/components/site/cta-link";

export function CtaBanner({
  heading = "Bring me your messiest process",
  body = "Book a 30-minute call. I'll tell you exactly how I'd automate it.",
}: {
  heading?: string;
  body?: string;
}) {
  return (
    <section className="flex flex-wrap items-end justify-between gap-6 rounded-[4px] bg-[var(--butter)] p-8 text-[var(--forest)] sm:p-10">
      <div>
        <h2 className="text-3xl font-semibold tracking-tight text-balance">
          {heading}
        </h2>
        <p className="mt-2 max-w-xl">{body}</p>
      </div>
      <CtaLink
        size="lg"
        className="h-12 rounded-[4px] bg-[var(--forest)] px-5 text-base text-white hover:bg-[var(--forest)]"
      >
        Book a call
      </CtaLink>
    </section>
  );
}
