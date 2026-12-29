// Brand mark: an "A" built from connected automation nodes. Butter
// badge with a forest mark, so it reads on the forest header and on white.
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Art The VA Specialist"
    >
      <rect x="4" y="4" width="92" height="92" rx="22" fill="#ffd95a" />
      <g
        fill="none"
        stroke="#0f4a3a"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M32 72 L50 28 L68 72" />
        <line x1="40" y1="54" x2="60" y2="54" />
      </g>
      <g fill="#0f4a3a">
        <circle cx="50" cy="28" r="8" />
        <circle cx="32" cy="72" r="8" />
        <circle cx="68" cy="72" r="8" />
      </g>
    </svg>
  );
}
