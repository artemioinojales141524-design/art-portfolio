// Brand mark: an "A" built from connected automation nodes. Self-contained
// dark badge, so it reads on both light and dark headers without theming.
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Art The VA Specialist"
    >
      <defs>
        <linearGradient id="logo-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3ec6f4" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="92" height="92" rx="22" fill="#0d1526" />
      <g
        fill="none"
        stroke="url(#logo-mark)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M32 72 L50 28 L68 72" />
        <line x1="40" y1="54" x2="60" y2="54" />
      </g>
      <g fill="url(#logo-mark)">
        <circle cx="50" cy="28" r="8" />
        <circle cx="32" cy="72" r="8" />
        <circle cx="68" cy="72" r="8" />
      </g>
    </svg>
  );
}
