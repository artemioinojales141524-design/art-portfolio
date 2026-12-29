import type { Metadata } from "next";
import s from "@/components/showcase/showcase.module.css";
import { WorkCard } from "@/components/showcase/work-card";
import { CtaBanner } from "@/components/site/cta-banner";
import { workCards } from "@/lib/work-cards";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Case studies of automation and AI systems for home care, restaurant software and a marketing agency. Most have a demo or a video.",
};

export default function WorkPage() {
  return (
    <div className={`${s.page} ${s.in} py-16`}>
      <h1>Case studies</h1>
      <p className="mt-4 max-w-xl">
        Real systems, with client names removed. Most have a demo you can try or
        a video you can watch.
      </p>
      <div className={s.jobs}>
        {workCards.map((card, i) => (
          <WorkCard
            key={card.slug}
            card={card}
            size={i === 0 || i === 3 || i === 4 ? "wide" : i < 6 ? "narrow" : undefined}
            forest={i === 0 || i === 3 || i === 6}
          />
        ))}
      </div>
      <p className={s.note}>
        Dashboard, email, résumé and time tracker screens show sample data.
      </p>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
