"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import s from "./showcase.module.css";

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 4.5 20 12 7 19.5Z" fill="currentColor" />
    </svg>
  );
}

/** Brand thumbnail with a play button. With no `src` it says "coming soon". */
export function VideoPlayer({
  src,
  poster,
  title,
  length,
}: {
  src?: string;
  poster: string;
  title: string;
  length?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <div className={s.player}>
      {src && (
        <video
          ref={video}
          src={src}
          controls={started}
          playsInline
          preload="none"
          aria-label={`${title} video walkthrough`}
        />
      )}
      {!started && (
        <Image
          src={poster}
          alt={`Thumbnail for the ${title} video`}
          width={1280}
          height={720}
          sizes="(max-width: 820px) 100vw, 800px"
        />
      )}
      {!started &&
        (src ? (
          <button
            type="button"
            className={s.play}
            aria-label={`Play the ${title} video`}
            onClick={() => {
              setStarted(true);
              void video.current?.play();
              video.current?.focus();
            }}
          >
            <span className={s.playIcon}>
              <PlayIcon />
            </span>
            <span className={s.chip}>Watch video{length && ` ${length}`}</span>
          </button>
        ) : (
          <div className={s.play}>
            <span className={s.chip}>Video coming soon</span>
          </div>
        ))}
    </div>
  );
}
