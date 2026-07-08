// Labeled screenshot for case-study MDX. The image links to the full-res file
// (opens in a new tab) since workflow diagrams are unreadable when scaled down.
// Plain <img> (not next/image) so only string props cross the MDX boundary.
export function ScreenshotCard({
  src,
  label,
}: {
  src: string;
  label: string;
}) {
  return (
    <figure className="not-prose m-0">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="block overflow-hidden rounded-lg border transition-shadow hover:shadow-md"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={label} loading="lazy" className="h-auto w-full" />
      </a>
      <figcaption className="mt-2 text-center text-sm font-medium text-muted-foreground">
        {label}
      </figcaption>
    </figure>
  );
}
