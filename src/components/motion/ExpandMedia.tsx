"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MODES } from "@/lib/media";

/**
 * A framed window that scroll opens into a full-bleed image.
 *
 * The whole move is one `clip-path: inset(...)` on a wrapper that is already
 * full width: the framed state is the inset, the full-bleed state is no inset.
 * Nothing is laid out twice and nothing reflows, so this stays on the
 * compositor — which is also why the corner radius travels inside the same
 * `inset()` via `round` rather than as a separate `border-radius` tween.
 *
 * The inner image counter-scales from a slight push to rest, so the frame
 * opening reads as a camera pulling back rather than a box growing.
 *
 *   full    — scrubbed both ways against the section, reversible
 *   light   — opens once on entry, no scrub, native scrolling untouched
 *   reduced — open from the start
 */
export function ExpandMedia({
  src,
  alt,
  caption,
  aspect = "16 / 9",
}: {
  src: string;
  alt: string;
  caption?: string;
  aspect?: string;
}) {
  const root = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const frame = el.querySelector("[data-frame]");
      const img = el.querySelector("[data-frame-img]");
      if (!frame || !img) return;

      const OPEN = "inset(0% 0% 0% 0% round 0px)";
      const SHUT = "inset(8% 14% 8% 14% round 20px)";

      const mm = gsap.matchMedia();

      mm.add(MODES.reduced, () => {
        gsap.set(frame, { clipPath: OPEN });
        gsap.set(img, { scale: 1 });
      });

      mm.add(MODES.full, () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "bottom 65%",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(frame, { clipPath: SHUT }, { clipPath: OPEN, ease: "none" }, 0).fromTo(
          img,
          { scale: 1.08 },
          { scale: 1, ease: "none" },
          0,
        );

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          gsap.set([frame, img], { clearProps: "clipPath,transform" });
        };
      });

      mm.add(MODES.light, () => {
        // Phones get the same gesture at a fraction of the distance, played
        // once on entry. Scrubbing a clip-path against a touch scroll reads as
        // lag, not as control.
        const tween = gsap.fromTo(
          frame,
          { clipPath: "inset(4% 6% 4% 6% round 16px)" },
          {
            clipPath: OPEN,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
        gsap.set(img, { scale: 1 });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(frame, { clearProps: "clipPath" });
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      {/*
        Server-rendered open. The framed start state is set by GSAP after mount,
        so a blocked or failed bundle leaves a correct full-bleed image rather
        than one clipped to a frame that will never open.
      */}
      <div
        data-frame
        className="relative max-h-[72vh] w-full overflow-hidden"
        style={{ aspectRatio: aspect }}
      >
        <Image
          data-frame-img
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      {caption && (
        <p className="mx-auto mt-3 max-w-[1280px] px-[var(--pad)] font-mono text-[11px] tracking-[0.06em] text-muted uppercase">
          {caption}
        </p>
      )}
    </div>
  );
}
