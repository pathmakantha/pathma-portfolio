"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { MODES, MOVING } from "@/lib/media";

type Tag = "h1" | "h2" | "h3" | "p" | "div";

type Props = {
  /**
   * Static content only. SplitText rewrites these nodes, so anything React
   * would re-render underneath it must be given a `key` by the caller that
   * changes with the text — otherwise React and SplitText fight over the DOM.
   */
  children: ReactNode;
  as?: Tag;
  className?: string;
  /** Play on mount (above the fold) instead of waiting to be scrolled to. */
  immediate?: boolean;
  delay?: number;
  stagger?: number;
};

/**
 * Line-by-line masked reveal.
 *
 * The server renders the finished text — no wrappers, no inline styles — so
 * the markup is complete and readable before any JavaScript runs and there is
 * nothing for hydration to disagree about. The split happens after mount.
 *
 * The pre-paint hidden state lives in CSS under `html[data-anim]`, which the
 * inline script in layout.tsx sets and its failsafe removes, so a bundle that
 * never arrives costs the animation and never the words.
 */
export function RevealText({
  children,
  as = "p",
  className,
  immediate = false,
  delay = 0,
  stagger = 0.08,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      // Motion off: just make it visible. Nothing is split, nothing moves.
      mm.add(MODES.reduced, () => {
        gsap.set(el, { autoAlpha: 1 });
      });

      mm.add(MOVING, () => {
        // SplitText builds its own aria-label by concatenating text nodes,
        // which runs words together across a <br> ("PathmaKudagammana").
        // innerText honours the line break, so take the label from there.
        const label = el.innerText.replace(/\s+/g, " ").trim();

        const split = new SplitText(el, {
          type: "lines",
          mask: "lines",
          linesClass: "reveal-line",
        });
        gsap.set(el, { autoAlpha: 1 });
        if (label) el.setAttribute("aria-label", label);

        const tween = gsap.from(split.lines, {
          // Past 100% plus the mask's bottom padding, or the descenders of the
          // line below would show through before the line plays.
          yPercent: 130,
          duration: 0.9,
          ease: "expo.out",
          stagger,
          delay,
          ...(immediate
            ? {}
            : {
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              }),
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          split.revert();
          el.removeAttribute("aria-label");
        };
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  const Tag = as;
  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      data-gsap="text"
      className={className}
    >
      {children}
    </Tag>
  );
}
