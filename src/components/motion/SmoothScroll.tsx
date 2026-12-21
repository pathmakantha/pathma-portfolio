"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { REDUCED } from "@/lib/media";

/**
 * One clock for the whole page: GSAP's ticker drives Lenis, Lenis tells
 * ScrollTrigger where the page is. Without that chain a pinned section and the
 * scroll it is pinned to run on two different rAF loops and visibly drift.
 *
 * What this deliberately does NOT do:
 *   - touch scrolling is left alone (`syncTouch` off), so phones keep their
 *     native momentum, rubber-banding and address-bar behaviour;
 *   - no keys are swallowed — space, page up/down, home/end and tab all work;
 *   - under prefers-reduced-motion Lenis is never constructed at all.
 */
export function SmoothScroll() {
  useEffect(() => {
    const initialHash = window.location.hash;
    const initialTarget = document.getElementById(initialHash.slice(1));
    const reducedMotion = window.matchMedia(REDUCED);
    let lenis: Lenis | null = null;
    const tick = (time: number) => lenis?.raf(time * 1000);
    const stopSmoothing = () => {
      if (!lenis) return;
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenis = null;
    };
    const syncMotion = () => {
      if (reducedMotion.matches) {
        stopSmoothing();
        return;
      }
      if (lenis) return;
      lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        syncTouch: false,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    };
    syncMotion();
    reducedMotion.addEventListener("change", syncMotion);

    /**
     * Same-page anchors. Left to the browser these jump instantly while Lenis
     * is mid-animation and the two fight. Handed to Lenis they ease, and focus
     * still moves to the target so keyboard users are not left behind.
     */
    const onClick = (e: MouseEvent) => {
      if (!lenis || e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const el = e.target as HTMLElement | null;
      const link = el?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;

      const id = link.getAttribute("href")?.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      lenis.scrollTo(target, {
        offset: -72,
        onComplete: () => {
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
          target.removeAttribute("tabindex");
        },
      });
      history.pushState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);

    /**
     * Every pin and scrub is measured in pixels, and a late web font changes
     * every one of those measurements. Re-measure once the fonts land.
     */
    const refresh = () => ScrollTrigger.refresh();
    let disposed = false;
    let frame = 0;
    const onLoad = () => {
      if (!disposed && lenis) refresh();
      if (!initialTarget) return;
      // The native fragment jump can run before pin spacers and fonts settle.
      // Resolve the section's final position after load and measurement.
      void document.fonts.ready.then(() => {
        if (disposed) return;
        frame = requestAnimationFrame(() => {
          if (window.location.hash !== initialHash) return;
          if (lenis) refresh();
          initialTarget.scrollIntoView({ block: "start", behavior: "instant" });
          if (lenis) ScrollTrigger.update();
        });
      });
    };
    void document.fonts.ready.then(() => {
      if (!disposed && lenis) refresh();
    });
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", onLoad);
      reducedMotion.removeEventListener("change", syncMotion);
      stopSmoothing();
    };
  }, []);

  return null;
}
