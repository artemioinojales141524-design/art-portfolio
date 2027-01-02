import Image from "next/image";
import Link from "next/link";
import type { WorkCardData } from "@/lib/work-cards";
import { BadgeArt, DoorsArt, InboxArt, PunchArt, ScoresArt, TicketsArt } from "./hero-art";
import s from "./showcase.module.css";

/** Same drawings as the first screen of these case studies. */
const drawings: Partial<Record<string, typeof DoorsArt>> = {
  "home-page-leads": DoorsArt,
  "highlevel-help-desk": TicketsArt,
  "caregiver-compliance-dashboard": BadgeArt,
  "resume-scoring-pipeline": ScoresArt,
  "va-time-tracker": PunchArt,
  "ai-email-orchestrator": InboxArt,
};

export function WorkCard({
  card,
  size,
  forest = false,
}: {
  card: WorkCardData;
  size?: "wide" | "narrow";
  forest?: boolean;
}) {
  const Drawing = drawings[card.slug];
  const shot = [
    s.shot,
    forest && s.shotForest,
    card.cutout && s.shotCut,
    Drawing && s.shotDrawing,
  ];
  return (
    <Link
      href={`/work/${card.slug}`}
      className={[s.job, size && s[size]].filter(Boolean).join(" ")}
    >
      <div className={shot.filter(Boolean).join(" ")}>
        {Drawing ? (
          <Drawing />
        ) : (
          <Image
            src={card.image}
            alt={card.alt}
            width={card.width}
            height={card.height}
            sizes="(max-width: 620px) 100vw, 60vw"
            className={card.alignRight ? s.right : undefined}
          />
        )}
      </div>
      <h3>{card.title}</h3>
      <p>
        {card.line} <b>{card.result}</b>
      </p>
    </Link>
  );
}
