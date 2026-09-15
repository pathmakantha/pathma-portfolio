"use client";

import { useEffect, useRef, useState } from "react";
import { sections, site } from "@/content/site";
import { Arrow, FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { ThemeToggle } from "./ThemeToggle";

const social = [
  { label: "LinkedIn", href: site.links.linkedin, Icon: LinkedInIcon, external: true, onPhone: false },
  { label: "GitHub", href: site.links.github, Icon: GitHubIcon, external: true, onPhone: false },
  { label: "Email", href: `mailto:${site.email}`, Icon: MailIcon, external: false, onPhone: false },
  // CV stays visible at every width — it is the action a recruiter came for.
  { label: "CV", href: site.cv, Icon: FileIcon, external: true, onPhone: true },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const shell = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (!shell.current?.contains(e.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-4 px-[var(--pad)] py-3.5">
      <div ref={shell} className="relative">
        <div className="flex items-center gap-1.5 rounded-full border border-line-2 bg-glass py-1.5 pr-1.5 pl-[18px] shadow-[0_10px_34px_-18px_#000] backdrop-blur-md">
          <span className="mr-2 text-[15px] font-semibold tracking-[-0.02em]">
            pathma<span className="text-accent">.</span>
          </span>

          <a
            href={`mailto:${site.email}`}
            className="group hidden sm:inline-flex items-center gap-1.5 rounded-full border border-btn-border bg-btn px-3.5 py-[7px] text-[13px] font-medium whitespace-nowrap transition-colors duration-200 hover:border-btn-border-hover hover:bg-btn-hover"
          >
            Let&apos;s talk <Arrow />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-[34px] w-[34px] shrink-0 place-content-center gap-1 rounded-full border border-transparent transition-colors duration-200 hover:border-line-2 hover:bg-hover"
          >
            <span
              className={`block h-[1.5px] w-3.5 rounded bg-ink-2 transition-transform duration-300 ${open ? "translate-y-[2.75px] rotate-45" : ""}`}
            />
            <span
              className={`block h-[1.5px] w-3.5 rounded bg-ink-2 transition-transform duration-300 ${open ? "-translate-y-[2.75px] -rotate-45" : ""}`}
            />
          </button>
        </div>

        {/* Kept mounted so it can animate out; inert to pointer and AT while closed. */}
        <nav
          id="site-menu"
          aria-label="Sections"
          aria-hidden={!open}
          inert={!open}
          className={`absolute top-[54px] left-0 flex min-w-[206px] origin-top-left flex-col rounded-2xl border border-line-2 bg-menu p-2 shadow-[0_26px_60px_-26px_#000] backdrop-blur-lg transition-[opacity,transform,visibility] duration-[220ms] ease-[cubic-bezier(.2,.8,.2,1)] ${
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

      <div className="flex items-center gap-1">
        <nav aria-label="Profiles" className="flex items-center gap-1">
          {social.map(({ label, href, Icon, external, onPhone }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`items-center gap-[7px] rounded-[10px] px-2 py-2 text-[13px] text-ink-2 transition-colors duration-200 hover:bg-hover hover:text-ink sm:px-3 ${
                onPhone ? "inline-flex" : "hidden sm:inline-flex"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden lg:inline">{label}</span>
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </div>
  );
}
