// Button-styled external link for use inside case-study MDX. Opens in a new
// tab. Inline color/underline styles win over the prose typography defaults;
// layout comes from Tailwind. Uses the brand primary color.
export function DocLinkButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: "var(--primary)", textDecoration: "none" }}
      className="not-prose inline-flex items-center gap-1 rounded-lg border border-primary/50 px-4 py-2 text-sm font-semibold transition-colors hover:bg-accent"
    >
      {children}
    </a>
  );
}
