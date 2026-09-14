"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "theme";
const EVENT = "themechange";

/** The theme actually in effect: an explicit choice, else the OS preference. */
function getSnapshot(): "light" | "dark" {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Server has no DOM and no OS preference; the design's home is dark. */
function getServerSnapshot(): "light" | "dark" {
  return "dark";
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    media.removeEventListener("change", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

/**
 * Flips between light and dark, remembering the choice.
 *
 * The theme itself is applied by a blocking script in layout.tsx before first
 * paint — doing it in React would flash the wrong theme on every load. This
 * component only reads the resulting state and writes a new one, which is why
 * it reads through `useSyncExternalStore` rather than holding its own copy.
 */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const next = theme === "dark" ? "light" : "dark";
  const label = `Switch to ${next} theme`;

  const toggle = () => {
    const root = document.documentElement;

    // Cross-fade the colour change, but only for as long as it takes.
    root.setAttribute("data-theme-switching", "");
    window.setTimeout(() => root.removeAttribute("data-theme-switching"), 300);

    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* private mode: not persisting is survivable, the page still switches */
    }
    window.dispatchEvent(new Event(EVENT));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="grid h-[34px] w-[34px] shrink-0 place-content-center rounded-full border border-transparent text-ink-2 transition-colors duration-200 hover:border-line-2 hover:bg-hover hover:text-ink"
    >
      {/* Both glyphs ship and CSS picks one, so the icon is correct in the
          blocking script's theme even before this component hydrates. */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        aria-hidden
        className="dark-icon h-4 w-4"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className="light-icon h-4 w-4"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    </button>
  );
}
