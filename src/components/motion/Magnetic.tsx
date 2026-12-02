"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { FINE_POINTER, NO_REDUCED } from "@/lib/media";

/**
 * Pulls its child a little way towards the cursor.
 *
 * Bound to `(hover: hover) and (pointer: fine)` so it never runs on touch,
 * where there is no cursor to follow and the transform would only fight the
 * tap target. `quickTo` writes straight to the transform each frame — no React
 * state, so no re-render per pointer move.
 */
export function Magnetic({
  children,
  strength = 0.3,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add(`${FINE_POINTER} and ${NO_REDUCED}`, () => {
        const toX = gsap.quickTo(el, "x", { duration: 0.42, ease: "power3" });
        const toY = gsap.quickTo(el, "y", { duration: 0.42, ease: "power3" });

        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          toX((e.clientX - (r.left + r.width / 2)) * strength);
          toY((e.clientY - (r.top + r.height / 2)) * strength);
        };
        const settle = () => {
          toX(0);
          toY(0);
        };

        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", settle);
        // A keyboard user tabbing away should not leave it stuck off-centre.
        el.addEventListener("focusout", settle);

        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", settle);
          el.removeEventListener("focusout", settle);
          gsap.set(el, { x: 0, y: 0 });
        };
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [strength] },
  );

  return (
    <span ref={ref} className={`inline-block will-change-transform ${className ?? ""}`}>
      {children}
    </span>
  );
}
