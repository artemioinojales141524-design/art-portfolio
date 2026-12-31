import type { Metadata } from "next";
import s from "@/components/showcase/showcase.module.css";
import { AppViewer } from "@/components/site/app-viewer";
import { CtaBanner } from "@/components/site/cta-banner";
import { webApps } from "@/lib/apps";

export const metadata: Metadata = {
  title: "Web Apps",
  description:
    "Web apps built from scratch: a store POS, an instant dashboard maker, a desktop in the browser, a clinic system and a private hiring tool. Open one and try it.",
};

// Apps a visitor can open come first; the private one is last.
const apps = [...webApps].sort(
  (a, b) => Number(a.external === false) - Number(b.external === false),
);

export default function AppsPage() {
  return (
    <div className={s.page}>
      <div className={s.forest}>
        <div className={`${s.in} pt-12 pb-14`}>
          <h1>Web apps</h1>
          <p className="mt-3 max-w-xl">
            Built from scratch with code. Four open with no login. The Talent
            Pool is private, so I show it with sample data.
          </p>
          <AppViewer apps={apps} />
        </div>
      </div>
      <div className={`${s.in} py-14`}>
        <p className="mb-10 max-w-2xl">
          All screens show sample data. The apps you can open need no login and
          run only in your browser, so nothing you type or upload is sent
          anywhere.
        </p>
        <CtaBanner />
      </div>
    </div>
  );
}
