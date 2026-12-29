// First-screen drawings in the three brand colors.
const F = "var(--forest)";
const B = "var(--butter)";

function Ticket({ x, y, turn, fill, title, from, tag, due }: {
  x: number; y: number; turn: number; fill: string; title: string; from: string; tag: string; due: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`} fill={F}>
      <path
        d="M10 0H410a10 10 0 0 1 10 10V68a17 17 0 0 0 0 34v58a10 10 0 0 1-10 10H10a10 10 0 0 1-10-10V102a17 17 0 0 0 0-34V10A10 10 0 0 1 10 0Z"
        fill={fill} stroke={F} strokeWidth="5"
      />
      <path d="M296 14V156" stroke={F} strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" />
      <text x="36" y="62" fontSize="31" fontWeight="600" letterSpacing="-.5">{title}</text>
      <text x="36" y="92" fontSize="18">{from}</text>
      <rect x="36" y="112" width={tag.length * 10 + 24} height="32" rx="4" />
      <text x="48" y="134" fontSize="17" fontWeight="600" fill={fill}>{tag}</text>
      <text x="308" y="66" fontSize="17">Reply in</text>
      <text x="308" y="98" fontSize="26" fontWeight="600" letterSpacing="-.5">{due}</text>
    </g>
  );
}

export function TicketsArt() {
  return (
    <svg viewBox="0 0 640 520" role="img" aria-label="Three sample support tickets, each with a priority and a reply deadline">
      <Ticket x={170} y={26} turn={5} fill="#fff" title="Billing question" from="From an email" tag="Normal" due="1 hour" />
      <Ticket x={24} y={196} turn={-4} fill="#fff" title="Add my manager" from="From an email" tag="Normal" due="1 hour" />
      <Ticket x={176} y={318} turn={3} fill={B} title="Can’t log in" from="From the form" tag="Urgent" due="15 min" />
    </svg>
  );
}

const doors = [
  ["AI chat", "M-17-13H17V9H-2L-11 18V9H-17Z"],
  ["Contact form", "M-19-13H19V13H-19ZM-19-13 0 3 19-13"],
  ["Newsletter", "M-16-16H16V16H-16ZM-9-7H9M-9 1H9M-9 9H3"],
  ["Free trial", "M-11-16 15 0-11 16Z"],
] as const;

export function DoorsArt() {
  return (
    <svg viewBox="0 0 680 500" role="img" aria-label="Four doors, AI chat, contact form, newsletter and free trial, all leading to one contact card">
      {doors.map(([name, icon], i) => (
        <g key={name} transform={`translate(${12 + i * 168} 0)`}>
          <text x="76" y="26" fontSize="21" fontWeight="600" textAnchor="middle" fill="#fff">{name}</text>
          <path d="M0 262V46H152V262" fill="#fff" />
          <path d="M12 262V58H140V262" fill={F} />
          <path d={i === 0 ? "M12 58 92 78V282L12 262Z" : "M12 58 122 68V272L12 262Z"} fill={B} />
          <path d={icon} transform={`translate(${i === 0 ? 50 : 64} 144)`} fill="none" stroke={F} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx={i === 0 ? 80 : 108} cy="188" r="5" fill={F} />
          <path d={`M76 290V318Q76 336 ${i < 2 ? 94 : 58} 336H${328 - i * 168}`} fill="none" stroke={B} strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <path d="M340 336V366" stroke={B} strokeWidth="4" />
      <g transform="translate(150 368)" fill={F}>
        <rect width="380" height="116" rx="8" fill="#fff" />
        <circle cx="58" cy="58" r="32" fill={B} />
        <circle cx="58" cy="49" r="10" />
        <path d="M38 76a20 17 0 0 1 40 0Z" />
        <text x="110" y="51" fontSize="26" fontWeight="600" letterSpacing="-.4">New lead saved</text>
        <text x="110" y="83" fontSize="18">Tagged by how they came in</text>
      </g>
    </svg>
  );
}
