"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MODES } from "@/lib/media";

/**
 * Pinned horizontal rail on desktop; an ordinary swipeable, snapping overflow
 * list everywhere else.
 *
 * Both modes render the same markup and the same cards — the phone version is
 * not a cut-down fallback, it is the native way to do the same thing.
 *
 * Keyboard: tabbing to a card that is off to the right moves the page scroll
 * to the point in the pin where that card is on screen, so focus is never
 * somewhere the reader cannot see.
 */
export function HorizontalGallery({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      const track = rail.current;
      if (!section || !track) return;

      const mm = gsap.matchMedia();
      mm.add(MODES.full, () => {
        const distance = () => Math.max(0, track.scrollWidth - section.clientWidth);

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            // Pin a little below the top so the section heading stays in view.
            start: "top 15%",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        const onFocusIn = (e: FocusEvent) => {
          const st = tween.scrollTrigger;
          if (!st) return;
          const target = e.target as HTMLElement | null;
          const card = target?.closest<HTMLElement>("[data-h-card]");
          if (!card) return;

          const total = distance();
          if (total <= 0) return;

          const progress = gsap.utils.clamp(0, 1, card.offsetLeft / total);
          window.scrollTo({ top: st.start + (st.end - st.start) * progress });
        };
        section.addEventListener("focusin", onFocusIn);

        return () => {
          section.removeEventListener("focusin", onFocusIn);
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(track, { clearProps: "transform" });
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} data-h-gallery className="lg:overflow-hidden">
      <div
        role="group"
        aria-label={label}
        className="-mx-[var(--pad)] overflow-x-auto px-[var(--pad)] pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0"
      >
        <div
          ref={rail}
          className="flex snap-x snap-mandatory gap-4 lg:snap-none lg:will-change-transform"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
