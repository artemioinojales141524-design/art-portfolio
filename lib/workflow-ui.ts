// Per-category color tokens for the GHL workflow showcase. Full static class
// strings (no interpolation) so Tailwind's scanner keeps every variant. Each
// category gets a hue that reads on both light and dark grounds; `dot` is the
// solid swatch used on filter chips, `chip` is the badge on a card face.
export interface CategoryStyle {
  chip: string;
  dot: string;
}

const FALLBACK: CategoryStyle = {
  chip: "bg-muted text-muted-foreground border-border",
  dot: "bg-muted-foreground",
};

export const CATEGORY_STYLES: Record<string, CategoryStyle> = {
  "Lead Generation & Nurture": {
    chip: "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-900",
    dot: "bg-sky-500",
  },
  "Missed Call Recovery": {
    chip: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-900",
    dot: "bg-rose-500",
  },
  "AI Call Handling": {
    chip: "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/50 dark:text-violet-300 dark:border-violet-900",
    dot: "bg-violet-500",
  },
  "Client Authorization Expiry": {
    chip: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-900",
    dot: "bg-amber-500",
  },
  "Compliance & Credentials": {
    chip: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-900",
    dot: "bg-emerald-500",
  },
  "Recruitment & Onboarding": {
    chip: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-900",
    dot: "bg-indigo-500",
  },
  "VA Acquisition": {
    chip: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200 dark:bg-fuchsia-950/50 dark:text-fuchsia-300 dark:border-fuchsia-900",
    dot: "bg-fuchsia-500",
  },
  "Reviews & Reputation": {
    chip: "bg-yellow-50 text-yellow-800 border-yellow-200 dark:bg-yellow-950/50 dark:text-yellow-300 dark:border-yellow-900",
    dot: "bg-yellow-500",
  },
  "Newsletter & Subscriptions": {
    chip: "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/50 dark:text-cyan-300 dark:border-cyan-900",
    dot: "bg-cyan-500",
  },
  "Seasonal Campaigns": {
    chip: "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/50 dark:text-orange-300 dark:border-orange-900",
    dot: "bg-orange-500",
  },
  "Personal Touchpoints": {
    chip: "bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/50 dark:text-pink-300 dark:border-pink-900",
    dot: "bg-pink-500",
  },
  "Access & List Management": {
    chip: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800/50 dark:text-slate-300 dark:border-slate-700",
    dot: "bg-slate-500",
  },
  "HighLevel Help Desk": {
    chip: "bg-lime-50 text-lime-800 border-lime-200 dark:bg-lime-950/50 dark:text-lime-300 dark:border-lime-900",
    dot: "bg-lime-500",
  },
  "Facebook Comment Auto-Reply": {
    chip: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-900",
    dot: "bg-purple-500",
  },
  "Home Page Leads": {
    chip: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-900",
    dot: "bg-blue-500",
  },
  Operations: {
    chip: "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-900",
    dot: "bg-teal-500",
  },
};

export function categoryStyle(category: string): CategoryStyle {
  return CATEGORY_STYLES[category] ?? FALLBACK;
}
