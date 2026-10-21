import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Shell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-[var(--pad)] ${className}`}>{children}</div>
  );
}

/**
 * Numbered section header. The index and the right-hand meta give a scanning
 * reader their place in the page without reading the heading itself.
 */
export function Heading({
  index,
  eyebrow,
  title,
  meta,
}: {
  index: string;
  eyebrow: string;
  title: string;
  meta?: string;
}) {
  return (
    <Reveal className="mb-10">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-[12px] tracking-[0.06em] text-accent">
            {index} — {eyebrow.toUpperCase()}
          </p>
          <h2 className="max-w-[18ch] text-[clamp(28px,3.6vw,48px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">
            {title}
          </h2>
        </div>
        {meta && <p className="font-mono text-[12px] text-muted">{meta}</p>}
      </div>
    </Reveal>
  );
}
