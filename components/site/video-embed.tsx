function toYouTubeEmbed(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/
  );
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}` : null;
}

export function VideoEmbed({ url, title }: { url: string; title: string }) {
  const youTubeSrc = toYouTubeEmbed(url);

  if (youTubeSrc) {
    return (
      <div className="aspect-video overflow-hidden rounded-xl border">
        <iframe
          src={youTubeSrc}
          title={`${title} — video walkthrough`}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }

  // Direct MP4 (Vercel Blob, Mux, etc.)
  return (
    <video
      src={url}
      controls
      preload="metadata"
      className="aspect-video w-full rounded-xl border"
    />
  );
}
