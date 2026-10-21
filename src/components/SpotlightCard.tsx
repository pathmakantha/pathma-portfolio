"use client";

import type { PointerEvent, ReactNode } from "react";

/**
 * Card with a periwinkle glow that tracks the pointer. The glow itself is
 * a CSS pseudo-element; this only feeds it coordinates, so there is no
 * re-render per pointer move.
 */
export function SpotlightCard({
  children,
  padded = false,
}: {
  children: ReactNode;
  /** The lead card carries more content and needs more room around it. */
  padded?: boolean;
}) {
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <article
      onPointerMove={onPointerMove}
      className={`spotlight relative flex flex-col overflow-hidden rounded-[18px] border border-line bg-card transition-[border-color,background-color,transform] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-0.5 hover:border-line-2 hover:bg-card-2 ${
        padded ? "p-[clamp(22px,3vw,40px)]" : "px-5 py-4"
      }`}
    >
      {children}
    </article>
  );
}
