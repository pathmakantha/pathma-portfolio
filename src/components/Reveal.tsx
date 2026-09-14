import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger position within a group, in seconds. */
  delay?: number;
  className?: string;
};

/**
 * Server component. Emits no inline styles beyond a transition delay, so the
 * markup is complete and readable before any JavaScript runs. RevealEngine
 * does the animating; globals.css holds the states.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <div
      data-reveal
      className={className}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
