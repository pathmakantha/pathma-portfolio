"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MOVING } from "@/lib/media";

/**
 * Section-to-section background tone.
 *
 * Each section used to paint its own band, which puts a hard edge at every
 * boundary. Instead one fixed layer sits behind the page and cross-fades as
 * the section under the middle of the viewport changes. It is an opacity
 * tween on a single element, so the compositor handles it and nothing
 * repaints.
 *
 * Deliberately one reader and one writer: every toned section feeding its own
 * scrubbed tween into the same layer means adjacent toned sections fight over
 * it. Here the scroll position is sampled once per update, the winning tone is
 * resolved, and a single eased setter is told where to go.
 *
 * Sections opt in with `data-tone="2"`. Until this mounts, CSS paints them the
 * old way (see `[data-tone]` in globals.css), so a page whose JavaScript never
 * arrives keeps its banding instead of going flat.
 */
export function ToneEngine() {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-tone-live", "");
    return () => root.removeAttribute("data-tone-live");
  }, []);

  useGSAP(() => {
    const layer = document.querySelector<HTMLElement>("[data-tone-layer]");
    if (!layer) return;

    const mm = gsap.matchMedia();
    mm.add(MOVING, () => {
      const sections = gsap.utils.toArray<HTMLElement>("[data-tone]");
      const setOpacity = gsap.quickTo(layer, "opacity", { duration: 0.4, ease: "power2.out" });

      const resolve = () => {
        const mid = window.innerHeight * 0.5;
        for (const section of sections) {
          const r = section.getBoundingClientRect();
          if (r.top <= mid && r.bottom >= mid) {
            return section.dataset.tone === "2" ? 1 : 0;
          }
        }
        return 0;
      };

      const trigger = ScrollTrigger.create({
        trigger: document.body,
        start: 0,
        end: "max",
        onUpdate: () => setOpacity(resolve()),
        onRefresh: () => gsap.set(layer, { opacity: resolve() }),
      });

      gsap.set(layer, { opacity: resolve() });

      return () => {
        trigger.kill();
        gsap.set(layer, { opacity: 0 });
      };
    });

    return () => mm.revert();
  }, []);

  return null;
}
