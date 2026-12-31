"use client";

import { useEffect, useState } from "react";
import s from "./profile.module.css";

/** Page menu. The highlight follows the section being read. */
export function SideNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const update = () => {
      const tops = items.map(
        ({ id }) => document.getElementById(id)?.getBoundingClientRect().top ?? 0,
      );
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      const reached = tops.filter((top) => top < window.innerHeight * 0.4).length;
      setActive(atEnd ? items.length - 1 : Math.max(0, reached - 1));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav
      aria-label="On this page"
      className={`${s.glide} ${s.sticky}`}
      style={{ "--i": active, "--row": "46px" } as React.CSSProperties}
    >
      {items.map((item, i) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          data-on={i === active || undefined}
          aria-current={i === active ? "location" : undefined}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
