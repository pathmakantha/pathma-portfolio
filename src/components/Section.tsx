import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Shell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[1180px] px-[var(--pad)] ${className}`}>{children}</div>
  );
}

export function Heading({ title, sub }: { title: string; sub: string }) {
  return (
    <Reveal className="mb-[30px]">
      <h2 className="text-[clamp(21px,2.4vw,26px)] font-semibold tracking-[-0.028em]">{title}</h2>
      <p className="mt-1.5 text-[13px] font-medium text-accent">{sub}</p>
    </Reveal>
  );
}
