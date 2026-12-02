"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOVING } from "@/lib/media";

/**
 * Travel in pixels across the whole time the element is on screen.
 * Higher depth reads as nearer the viewer, so it moves further.
 */
const TRAVEL = { 1: 26, 2: 58, 3: 104 } as const;

export function Parallax({
  depth = 2,
  children,
  className,
  fromTop = false,
  "aria-hidden": ariaHidden,
}: {
  depth?: 1 | 2 | 3;
  children: ReactNode;
  className?: string;
  /**
   * For elements already on screen at scroll 0. The default range starts when
   * the element enters from the bottom, which for above-the-fold content means
   * it loads already halfway through its travel and visibly offset.
   */
  fromTop?: boolean;
  "aria-hidden"?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add(MOVING, (ctx) => {
        const full = Boolean(ctx.conditions?.full);
        // Phones get a fraction of the travel: the same offset that reads as
        // depth on a wide screen just looks like drift on a narrow one.
        const travel = TRAVEL[depth] * (full ? 1 : 0.4);

        const tween = gsap.fromTo(
          el,
          { y: fromTop ? 0 : travel },
          {
            y: -travel,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: fromTop ? "top top" : "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(el, { clearProps: "transform" });
        };
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [depth, fromTop] },
  );

  return (
    <div ref={ref} className={className} aria-hidden={ariaHidden}>
      {children}
    </div>
  );
}
