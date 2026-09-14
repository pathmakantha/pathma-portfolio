"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const ROTATE_MS = 3600;
const FADE_MS = 260;

/** Cycles the three languages Pathma actually works in. Decorative, so aria-hidden. */
export function Greeting() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let swap: ReturnType<typeof setTimeout>;
    const tick = setInterval(() => {
      setVisible(false);
      swap = setTimeout(() => {
        setIndex((i) => (i + 1) % site.greetings.length);
        setVisible(true);
      }, FADE_MS);
    }, ROTATE_MS);

    return () => {
      clearInterval(tick);
      clearTimeout(swap);
    };
  }, []);

  const current = site.greetings[index] ?? site.greetings[0];

  return (
    <p className="mb-4 flex h-[1.4em] items-center text-sm text-ink-2" aria-hidden>
      <span
        className={`transition-opacity duration-[260ms] ${visible ? "opacity-100" : "opacity-0"} ${
          current.script === "sinhala" ? "font-sinhala text-[15px]" : ""
        }`}
      >
        {current.text}
      </span>
    </p>
  );
}
