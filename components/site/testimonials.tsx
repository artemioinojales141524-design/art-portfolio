import { Quote } from "lucide-react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  placeholder?: boolean;
}

// TODO(Art): replace placeholder slots with real quotes (Jo / colleagues)
// once collected. Placeholder cards are skipped at render time, so shipping
// with fewer than three is fine.
const testimonials: Testimonial[] = [
  {
    quote: "[TESTIMONIAL — pending]",
    author: "Agency operations lead",
    role: "Home care agency",
    placeholder: true,
  },
  {
    quote: "[TESTIMONIAL — pending]",
    author: "Agency owner",
    role: "Home care agency",
    placeholder: true,
  },
  {
    quote: "[TESTIMONIAL — pending]",
    author: "Colleague",
    role: "Operations team",
    placeholder: true,
  },
];

export function Testimonials() {
  const visible = testimonials.filter((t) => !t.placeholder);
  if (visible.length === 0) return null;

  return (
    <section className="py-16">
      <h2 className="text-2xl font-semibold tracking-tight">
        What people say
      </h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {visible.map((t) => (
          <figure key={t.author} className="rounded-xl border p-6">
            <Quote className="size-5 text-primary" />
            <blockquote className="mt-3 text-sm leading-relaxed">
              {t.quote}
            </blockquote>
            <figcaption className="mt-4 text-sm">
              <span className="font-medium">{t.author}</span>
              <span className="block text-muted-foreground">{t.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
