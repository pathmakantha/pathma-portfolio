"use client";

import { useEffect, useRef, useState } from "react";
import { sections, site } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { REDUCED } from "@/lib/media";
import { Arrow } from "./icons";
import { ThemeToggle } from "./ThemeToggle";
import { Magnetic } from "./motion/Magnetic";

/**
 * Frosted top bar. Section numbers double as a progress indication, so a
 * reader always knows how far through they are.
 *
 * It compacts once the page has moved, gets out of the way on the way down and
 * comes back on the way up — but never while the menu is open or while focus
 * is inside it, because a keyboard user tabbing through the links must not
 * have them slide off the top of the screen.
 *
 * Six links plus the logo, toggle and CTA need more than `lg` to sit on one
 * line, so the disclosure runs up to `xl`.
 */
export function Nav() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement | null>(null);
  const menu = useRef<HTMLElement | null>(null);
  const toggle = useRef<HTMLButtonElement | null>(null);
  const shell = useRef<HTMLDivElement | null>(null);

  // Mirrored into a ref so the scroll callback can read it without being torn
  // down and rebuilt every time the menu opens.
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  /* ── show / hide / compact ───────────────────────────────────────────── */
  useGSAP(() => {
    const el = header.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        el.dataset.compact = String(y > 24);

        const focusInside = el.contains(document.activeElement);
        const hide = self.direction === 1 && y > 240 && !openRef.current && !focusInside;
        el.dataset.hidden = String(hide);
      },
    });

    return () => trigger.kill();
  }, []);

  // Opening the menu always brings the bar back with it.
  useEffect(() => {
    if (open && header.current) header.current.dataset.hidden = "false";
  }, [open]);

  /* ── menu animation ──────────────────────────────────────────────────── */
  useGSAP(
    () => {
      const panel = menu.current;
      if (!panel) return;
      const items = panel.querySelectorAll("a");

      if (window.matchMedia(REDUCED).matches) {
        gsap.set(panel, { autoAlpha: open ? 1 : 0, y: 0, scale: 1 });
        gsap.set(items, { autoAlpha: 1, y: 0 });
        return;
      }

      if (!open) {
        gsap.to(panel, { autoAlpha: 0, y: -8, scale: 0.97, duration: 0.2, ease: "power2.in" });
        return;
      }

      const tl = gsap
        .timeline()
        .fromTo(
          panel,
          { autoAlpha: 0, y: -10, scale: 0.97 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.28, ease: "power3.out" },
        )
        .fromTo(
          items,
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.04, ease: "power2.out" },
          "<0.05",
        );

      return () => {
        tl.kill();
      };
    },
    { dependencies: [open] },
  );

  /* ── dismissal ───────────────────────────────────────────────────────── */
  useEffect(() => {
    if (!open) return;

    const close = (returnFocus: boolean) => {
      setOpen(false);
      if (returnFocus) toggle.current?.focus();
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onDown = (e: MouseEvent) => {
      if (!shell.current?.contains(e.target as Node)) close(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  return (
    <header
      ref={header}
      data-compact="false"
      data-hidden="false"
      className="site-header frost sticky top-0 z-50 border-b border-line"
    >
      <div
        ref={shell}
        className="header-row relative mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-[var(--pad)] py-2.5"
      >
        <a href="#top" className="py-2.5 text-[17px] font-semibold tracking-[-0.02em]">
          pathma<span className="text-accent">.</span>
        </a>

        <nav aria-label="Sections" className="hidden xl:flex xl:flex-wrap xl:gap-0.5">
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

          <Magnetic strength={0.22} className="hidden sm:inline-block">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-solid px-5 py-3 text-sm font-medium text-on-solid transition-colors duration-200 hover:bg-solid-hover"
            >
              Let&apos;s talk <Arrow />
            </a>
          </Magnetic>

          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="section-menu"
            aria-label={open ? "Close sections" : "Open sections"}
            className="grid h-[38px] w-[38px] shrink-0 place-content-center gap-1 rounded-lg border border-line-2 transition-colors duration-200 hover:bg-hover xl:hidden"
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
          ref={menu}
          id="section-menu"
          aria-label="Sections"
          aria-hidden={!open}
          inert={!open}
          className="invisible absolute top-[calc(100%+8px)] right-[var(--pad)] flex min-w-[220px] origin-top-right flex-col rounded-2xl border border-line-2 bg-menu p-2 opacity-0 shadow-[0_26px_60px_-26px_#000] backdrop-blur-lg xl:hidden"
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
