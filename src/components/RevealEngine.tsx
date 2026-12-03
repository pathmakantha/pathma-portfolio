"use client";

import { useEffect } from "react";

/**
 * Handles the CSS entrance reveals. The failsafe remains armed until
 * observation is set up.
 */
export function RevealEngine() {
  useEffect(() => {
    const root = document.documentElement;
    if (!("IntersectionObserver" in window)) {
      root.setAttribute("data-anim-off", "");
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
      { rootMargin: "0px 0px -5% 0px", threshold: 0.01 },
    );

    document
      .querySelectorAll("[data-reveal]:not([data-enter]), [data-rise]:not([data-enter])")
      .forEach((el) => observer.observe(el));
    root.setAttribute("data-anim-ready", "");

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return null;
}
