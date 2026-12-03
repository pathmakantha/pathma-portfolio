"use client";

import { useRef, type ReactNode } from "react";
import { gsap, type ScrollTrigger as ST, useGSAP } from "@/lib/gsap";
import { MODES } from "@/lib/media";

/**
 * Cards that stack. Each one sticks under the header while the next rises
 * over it; the card underneath recedes — scrubbed, so it reverses exactly on
 * the way back up.
 *
 * Desktop only. On a phone the cards are a plain vertical list: sticky
 * stacking on a short viewport buries content behind content.
 */
export function StackedCards({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add(MODES.full, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]", el);
        const triggers: ST[] = [];

        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;

          // Fade the card's CONTENTS, not the card. Fading the card itself
          // makes it translucent, and then the card beneath shows straight
          // through the one covering it.
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: next,
              // Not "top bottom": the card beneath would start fading the
              // moment the next one appeared at the foot of the screen, long
              // before anything overlaps. This begins as the next card closes
              // in and finishes as it reaches the sticky line.
              start: "top 92%",
              end: "top 150px",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          tl.to(card, { scale: 0.945, ease: "none", transformOrigin: "50% 0%" }, 0).to(
            card.children,
            { opacity: 0.32, ease: "none" },
            0,
          );

          if (tl.scrollTrigger) triggers.push(tl.scrollTrigger);
        });

        return () => {
          triggers.forEach((t) => t.kill());
          gsap.set(cards, { clearProps: "transform" });
          cards.forEach((c) => gsap.set(c.children, { clearProps: "opacity" }));
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    // Flex on phones, block on desktop: a sticky flex item is stretched to its
    // flex line and so has nothing to stick within — it simply never sticks.
    <div ref={root} data-stack className="flex flex-col gap-4 motion-safe:lg:block">
      {children}
    </div>
  );
}
