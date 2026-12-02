/**
 * Breakpoints shared by every animation, so "desktop" means one thing across
 * the site. 1024px is Tailwind's `lg` — if that moves, this moves with it.
 */
export const DESKTOP = "(min-width: 1024px)";
export const BELOW_DESKTOP = "(max-width: 1023.98px)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";
export const NO_REDUCED = "(prefers-reduced-motion: no-preference)";
export const REDUCED = "(prefers-reduced-motion: reduce)";

/**
 * The three modes every animation is written for. gsap.matchMedia() builds and
 * tears these down as the query flips, so resizing across the breakpoint or
 * switching the OS motion setting swaps behaviour without a reload.
 *
 *   full    — desktop with motion allowed: pins, horizontal scroll, scrubs
 *   light   — phone and tablet with motion allowed: no pins, native scrolling
 *   reduced — motion not allowed: everything sits in its final state
 */
export const MODES = {
  full: `${DESKTOP} and ${NO_REDUCED}`,
  light: `${BELOW_DESKTOP} and ${NO_REDUCED}`,
  reduced: REDUCED,
} as const;

/** Both motion-allowed modes, for animations that only differ by distance. */
export const MOVING = { full: MODES.full, light: MODES.light } as const;
