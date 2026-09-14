"use client";

import type { PointerEvent, ReactNode } from "react";

/**
 * Card with a periwinkle glow that tracks the pointer. The glow itself is
 * a CSS pseudo-element; this only feeds it coordinates, so there is no
 * re-render per pointer move.
 */
export function SpotlightCard({ children }: { children: ReactNode }) {
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <article
      onPointerMove={onPointerMove}
      className="spotlight relative overflow-hidden rounded-[14px] border border-line bg-card px-5 py-4 transition-[border-color,background-color,transform] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-0.5 hover:border-line-2 hover:bg-card-2"
    >
      {children}
    </article>
  );
}
