"use client";

import { useEffect } from "react";

/**
 * The only piece of JavaScript the page needs in order to animate.
 *
 * Elements ship from the server with no inline styles; the hidden state comes
 * from CSS gated on `html[data-anim]`. This component plays the hero entrance,
 * observes everything else, and marks itself ready so the inline failsafe in
 * layout.tsx stands down.
 */
export function RevealEngine() {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-anim-ready", "");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.removeAttribute("data-anim");
      return;
    }

    // Hero: plays straight away, staggered by each element's transition-delay.
    const entrance = document.querySelectorAll("[data-enter]");
    const raf = requestAnimationFrame(() => {
      entrance.forEach((el) => el.classList.add("is-in"));
    });

    // Everything else: plays once, when scrolled to.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    document
      .querySelectorAll("[data-reveal]:not([data-enter]), [data-rise]:not([data-enter])")
      .forEach((el) => observer.observe(el));

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return null;
}
