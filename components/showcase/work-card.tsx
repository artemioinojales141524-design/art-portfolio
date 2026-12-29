import Image from "next/image";
import Link from "next/link";
import type { WorkCardData } from "@/lib/work-cards";
import s from "./showcase.module.css";

export function WorkCard({
  card,
  size,
  forest = false,
}: {
  card: WorkCardData;
  size?: "wide" | "narrow";
  forest?: boolean;
}) {
  const shot = [s.shot, forest && s.shotForest, card.cutout && s.shotCut];
  return (
    <Link
      href={`/work/${card.slug}`}
      className={[s.job, size && s[size]].filter(Boolean).join(" ")}
    >
      <div className={shot.filter(Boolean).join(" ")}>
        <Image
          src={card.image}
          alt={card.alt}
          width={card.width}
          height={card.height}
          sizes="(max-width: 620px) 100vw, 60vw"
          className={card.alignRight ? s.right : undefined}
        />
      </div>
      <h3>{card.title}</h3>
      <p>
        {card.line} <b>{card.result}</b>
      </p>
    </Link>
  );
}
