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

const scores = [
  ["Scheduler", 3],
  ["Customer support", 2],
  ["Admin", 2],
  ["Recruiter", 1],
] as const;

export function ScoresArt() {
  return (
    <svg viewBox="0 0 680 500" role="img" aria-label="A sample résumé with one line highlighted, leading to a score card that gives that line as the reason for a 3 out of 3">
      {[-6, 4].map((turn) => (
        <rect key={turn} x="26" y="42" width="286" height="400" rx="8" fill="#fff" stroke={F} strokeWidth="5" transform={`rotate(${turn} 169 242)`} />
      ))}
      <g transform="translate(26 42)" fill={F}>
        <rect width="286" height="400" rx="8" fill="#fff" stroke={F} strokeWidth="5" />
        <circle cx="58" cy="62" r="30" fill={B} />
        <circle cx="58" cy="54" r="9" />
        <path d="M40 79a18 15 0 0 1 36 0Z" />
        <text x="104" y="59" fontSize="25" fontWeight="600" letterSpacing="-.4">Résumé</text>
        <text x="104" y="84" fontSize="17">Sample applicant</text>
        <text x="28" y="140" fontSize="19" fontWeight="600">Experience</text>
        <rect x="16" y="156" width="254" height="66" rx="4" fill={B} />
        <text x="28" y="183" fontSize="18" fontWeight="600">Planned weekly shifts</text>
        <text x="28" y="207" fontSize="18" fontWeight="600">for 12 staff</text>
        <path d="M30 248H252M30 272H214M30 318H132M30 346H252M30 370H190" stroke={F} strokeWidth="6" strokeLinecap="round" opacity=".22" />
      </g>
      <path d="M298 231H336Q354 231 354 213V170Q354 152 372 152H384" fill="none" stroke={B} strokeWidth="4" strokeLinecap="round" />
      <g transform="translate(372 66)" fill={F}>
        <rect width="300" height="332" rx="8" fill={B} />
        <rect x="12" y="12" width="276" height="126" rx="4" />
        {scores.map(([role, score], i) => {
          const y = i === 0 ? 50 : 126 + i * 58;
          return (
            <g key={role} fill={i === 0 ? "#fff" : F}>
              <text x="28" y={y} fontSize={i === 0 ? 25 : 20} fontWeight="600" letterSpacing="-.3">{role}</text>
              {[0, 1, 2].map((n) => (
                <circle key={n} cx={218 + n * 24} cy={y - 7} r="8" fill={n < score ? (i === 0 ? B : F) : "none"} stroke={i === 0 ? B : F} strokeWidth="2.5" />
              ))}
              {i > 0 && i < 3 && <path d={`M28 ${y + 22}H272`} stroke={F} strokeWidth="2" opacity=".25" />}
            </g>
          );
        })}
        <text x="28" y="86" fontSize="17" fill={B}>Reason</text>
        <text x="28" y="112" fontSize="18" fill="#fff">Planned shifts for 12 staff</text>
      </g>
    </svg>
  );
}

const punches = [
  ["In", "8:00 AM"],
  ["Lunch", "12:00 PM"],
  ["Back", "12:30 PM"],
  ["Out", "4:30 PM"],
] as const;

/** onButter: for a yellow background, where the yellow card and arrow would not show. */
export function PunchArt({ onButter = false }: { onButter?: boolean } = {}) {
  const arrow = onButter ? F : B;
  return (
    <svg viewBox="0 0 680 500" role="img" aria-label="A punch card coming out of a time clock, leading to a finished paystub PDF">
      <g transform="translate(20 8)" fill={F}>
        <rect width="300" height="222" rx="14" fill="#fff" />
        <circle cx="150" cy="92" r="72" fill={B} stroke={F} strokeWidth="6" />
        {[0, 90, 180, 270].map((a) => (
          <path key={a} d="M150 32V43" stroke={F} strokeWidth="5" strokeLinecap="round" transform={`rotate(${a} 150 92)`} />
        ))}
        <path d="M150 92V48M150 92 123 107" stroke={F} strokeWidth="7" strokeLinecap="round" />
        <circle cx="150" cy="92" r="7" />
        <rect x="26" y="186" width="248" height="16" rx="8" />
      </g>
      <g transform="translate(62 202)" fill={F}>
        <path d="M0 0H216V276a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8Z" fill={onButter ? "#fff" : B} stroke={onButter ? F : "none"} strokeWidth="5" />
        <path d="M0 0H216V8H0Z" opacity=".3" />
        <text x="20" y="54" fontSize="24" fontWeight="600" letterSpacing="-.4">Monday</text>
        {punches.map(([name, time], i) => (
          <g key={name}>
            <path d={`M20 ${76 + i * 50}H196`} stroke={F} strokeWidth="2" opacity=".3" />
            <text x="20" y={109 + i * 50} fontSize="19">{name}</text>
            <text x="196" y={109 + i * 50} fontSize="20" fontWeight="600" textAnchor="end">{time}</text>
          </g>
        ))}
      </g>
      <path d="M278 344H374" stroke={arrow} strokeWidth="4" strokeLinecap="round" />
      <path d="M364 332 378 344 364 356" fill="none" stroke={arrow} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(404 128) rotate(3)" fill={F}>
        <path d="M8 0H196L256 60V332a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8V8A8 8 0 0 1 8 0Z" fill="#fff" />
        <path d="M196 0V52a8 8 0 0 0 8 8H256Z" fill={arrow} />
        <text x="24" y="56" fontSize="29" fontWeight="600" letterSpacing="-.5">Paystub</text>
        <text x="24" y="86" fontSize="18">Two weeks</text>
        <path d="M24 110H232M24 210H232" stroke={F} strokeWidth="2" opacity=".25" />
        <text x="24" y="146" fontSize="18">Hours worked</text>
        <text x="24" y="190" fontSize="42" fontWeight="600" letterSpacing="-1">80</text>
        <text x="24" y="243" fontSize="18">Sent Friday, 6 PM</text>
        <rect x="24" y="268" width="116" height="42" rx="4" />
        <path d="M39 289 47 297 61 281" fill="none" stroke={B} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="72" y="296" fontSize="19" fontWeight="600" fill="#fff">PDF</text>
      </g>
    </svg>
  );
}

const credentials = ["HCA registration", "TB test", "CPR", "Training", "Government ID"];

export function BadgeArt() {
  return (
    <svg viewBox="0 0 680 500" role="img" aria-label="A caregiver ID badge listing five credentials. The TB test is highlighted and leads to a calendar that says 3 days left">
      <path d="M124 0 158 62M204 0 170 62" stroke={B} strokeWidth="14" />
      <g transform="translate(14 50)" fill={F}>
        <rect width="300" height="432" rx="14" fill="#fff" />
        <rect x="118" y="16" width="64" height="14" rx="7" />
        <circle cx="62" cy="88" r="36" fill={B} />
        <circle cx="62" cy="78" r="11" />
        <path d="M40 108a22 18 0 0 1 44 0Z" />
        <text x="114" y="84" fontSize="26" fontWeight="600" letterSpacing="-.4">Caregiver</text>
        <text x="114" y="110" fontSize="18">Sample badge</text>
        <rect x="14" y="196" width="272" height="52" rx="4" fill={B} />
        {credentials.map((name, i) => {
          const y = 170 + i * 58;
          return (
            <g key={name}>
              <text x="28" y={y + 7} fontSize="20" fontWeight="600" letterSpacing="-.2">{name}</text>
              <circle cx="258" cy={y} r="14" fill={i === 1 ? F : "none"} stroke={F} strokeWidth="2.5" />
              {i === 1 ? (
                <path d={`M258 ${y - 7}V${y + 1}M258 ${y + 6.5}V${y + 7}`} stroke={B} strokeWidth="3.5" strokeLinecap="round" />
              ) : (
                <path d={`M252 ${y} 256.5 ${y + 5} 265 ${y - 5}`} fill="none" stroke={F} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              )}
              {i > 1 && i < 4 && <path d={`M28 ${y + 29}H272`} stroke={F} strokeWidth="2" opacity=".2" />}
            </g>
          );
        })}
      </g>
      <path d="M314 272H378" stroke={B} strokeWidth="4" strokeLinecap="round" />
      <path d="M368 260 382 272 368 284" fill="none" stroke={B} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(400 118)" fill={F}>
        <rect width="268" height="304" rx="10" fill={B} />
        <path d="M12 66V20a8 8 0 0 1 8-8H248a8 8 0 0 1 8 8V66Z" />
        <text x="134" y="50" fontSize="25" fontWeight="600" textAnchor="middle" fill="#fff">TB test</text>
        <path d="M66-14V20M202-14V20" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
        <text x="134" y="186" fontSize="128" fontWeight="600" letterSpacing="-4" textAnchor="middle">3</text>
        <text x="134" y="222" fontSize="24" fontWeight="600" textAnchor="middle">days left</text>
        <rect x="58" y="244" width="152" height="40" rx="4" />
        <text x="134" y="271" fontSize="19" fontWeight="600" textAnchor="middle" fill={B}>Follow up</text>
      </g>
    </svg>
  );
}

const emails = ["Weekly newsletter", "Can’t make my shift", "Invoice is ready", "Job application"];
const people = ["Billing", "Coordinator", "Hiring"];

/** onButter: for a yellow background, where the yellow card and lines would not show. */
export function InboxArt({ onButter = false }: { onButter?: boolean } = {}) {
  const line = onButter ? F : B;
  return (
    <svg viewBox="0 0 680 500" role="img" aria-label="A shared inbox with four sample emails. The one that says can’t make my shift is highlighted and goes to the coordinator">
      <g transform="translate(14 54)" fill={F}>
        <rect width="330" height="392" rx="14" fill="#fff" />
        <text x="28" y="58" fontSize="29" fontWeight="600" letterSpacing="-.5">Shared inbox</text>
        <text x="28" y="86" fontSize="18">6:04 AM</text>
        <rect x="14" y="176" width="302" height="66" rx="4" fill={B} />
        {emails.map((title, i) => {
          const y = 140 + i * 69;
          return (
            <g key={title}>
              <path d={`M28 ${y - 11}H60V${y + 12}H28ZM28 ${y - 11} 44 ${y + 3} 60 ${y - 11}`} fill="none" stroke={F} strokeWidth="2.5" strokeLinejoin="round" />
              <text x="76" y={y + 7} fontSize="20" fontWeight={i === 1 ? 700 : 500} letterSpacing="-.2">{title}</text>
              {i === 3 && <path d={`M28 ${y - 34}H302`} stroke={F} strokeWidth="2" opacity=".2" />}
            </g>
          );
        })}
      </g>
      <path d="M368 263H388Q402 263 402 249V128Q402 114 416 114H432M402 263V398Q402 412 416 412H432" fill="none" stroke={line} strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
      <path d="M344 263H424" stroke={line} strokeWidth="5" strokeLinecap="round" />
      <path d="M414 250 428 263 414 276" fill="none" stroke={line} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {people.map((name, i) => {
        const on = i === 1;
        const ink = on && onButter ? "#fff" : F;
        return (
          <g key={name} transform={`translate(440 ${on ? 196 : i === 0 ? 70 : 368})`} fill={ink}>
            <rect width="226" height={on ? 134 : 88} rx="10" fill={on ? line : "#fff"} />
            <circle cx="42" cy="44" r="24" fill={on && !onButter ? F : B} />
            <g fill={on && !onButter ? B : F}>
              <circle cx="42" cy="38" r="7.5" />
              <path d="M28 58a14 12 0 0 1 28 0Z" />
            </g>
            <text x="78" y="51" fontSize="22" fontWeight="600" letterSpacing="-.3">{name}</text>
            {on && (
              <>
                <rect x="18" y="82" width="190" height="36" rx="4" fill={onButter ? B : F} />
                <text x="113" y="106" fontSize="18" fontWeight="600" textAnchor="middle" fill={onButter ? F : B}>Sent in seconds</text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}
