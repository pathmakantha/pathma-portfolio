"use client";

import { useEffect, useRef, useState } from "react";
import { sections, site } from "@/content/site";
import { Arrow } from "./icons";
import { ThemeToggle } from "./ThemeToggle";

/**
 * A real top bar rather than a floating pill. Section numbers double as a
 * progress indication, so a reader always knows how far through they are.
 * Below `lg` the links collapse into a disclosure, because five of them plus
 * the CTA cannot share a phone's width.
 */
export function Nav() {
  const [open, setOpen] = useState(false);
  const shell = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: MouseEvent) => {
      if (!shell.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg-2/90 backdrop-blur-md">
      <div
        ref={shell}
        className="relative mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-[var(--pad)] py-2.5"
      >
        <a href="#top" className="py-2.5 text-[17px] font-semibold tracking-[-0.02em]">
          pathma<span className="text-accent">.</span>
        </a>

        <nav aria-label="Sections" className="hidden lg:flex lg:flex-wrap lg:gap-0.5">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-lg px-3 py-3 font-mono text-[12px] tracking-[0.04em] text-ink-2 transition-colors duration-200 hover:bg-hover hover:text-ink"
            >
              <span className="text-muted">{s.index}</span> {s.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />

          <a
            href={`mailto:${site.email}`}
            className="group hidden items-center gap-2 rounded-full bg-solid px-5 py-3 text-sm font-medium text-on-solid transition-colors duration-200 hover:bg-solid-hover sm:inline-flex"
          >
            Let&apos;s talk <Arrow />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="section-menu"
            aria-label={open ? "Close sections" : "Open sections"}
            className="grid h-[38px] w-[38px] shrink-0 place-content-center gap-1 rounded-lg border border-line-2 transition-colors duration-200 hover:bg-hover lg:hidden"
          >
            <span
              className={`block h-[1.5px] w-4 rounded bg-ink-2 transition-transform duration-300 ${open ? "translate-y-[2.75px] rotate-45" : ""}`}
            />
            <span
              className={`block h-[1.5px] w-4 rounded bg-ink-2 transition-transform duration-300 ${open ? "-translate-y-[2.75px] -rotate-45" : ""}`}
            />
          </button>
        </div>

        {/* Kept mounted so it can animate out; inert to pointer and AT while closed. */}
        <nav
          id="section-menu"
          aria-label="Sections"
          aria-hidden={!open}
          inert={!open}
          className={`absolute top-[calc(100%+8px)] right-[var(--pad)] flex min-w-[220px] origin-top-right flex-col rounded-2xl border border-line-2 bg-menu p-2 shadow-[0_26px_60px_-26px_#000] backdrop-blur-lg transition-[opacity,transform,visibility] duration-[220ms] ease-[cubic-bezier(.2,.8,.2,1)] lg:hidden ${
            open
              ? "visible translate-y-0 scale-100 opacity-100"
              : "invisible -translate-y-2 scale-[0.97] opacity-0"
          }`}
        >
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between gap-3 rounded-[9px] px-3 py-2.5 text-sm text-ink-2 transition-colors duration-150 hover:bg-hover hover:text-ink"
            >
              {s.label}
              <span className="font-mono text-[10px] text-muted">{s.index}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
