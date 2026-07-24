import type { Metadata } from "next";
import { BookingEmbed } from "@/components/site/booking-embed";
import { LeadForm } from "@/components/site/lead-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a call or send a message, and tell me about the process you want automated.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">
        Let&apos;s talk about your agency
      </h1>
      <p className="mt-2 max-w-xl text-muted-foreground">
        Bring your messiest process. In 30 minutes I&apos;ll tell you exactly
        how I&apos;d automate it, and whether it&apos;s worth automating at
        all.
      </p>

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-semibold tracking-tight">
          Book a call
        </h2>
        <BookingEmbed />
      </section>

      <section className="relative mt-12">
        <h2 className="mb-3 text-xl font-semibold tracking-tight">
          Or send a message
        </h2>
        <LeadForm />
      </section>
    </div>
  );
}
