import { site } from "@/content/site";
import { Shell } from "./Section";
import { Reveal } from "./Reveal";

/**
 * Four figures a recruiter can check against the rest of the page. Nothing
 * here is an engagement metric — they are counts of things the site already
 * states, which is why they can be stated at this size.
 */
export function Proof() {
  return (
    <section aria-label="At a glance" data-tone="1" className="border-b border-line">
      <Shell className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {site.proof.map((p, i) => (
          <Reveal key={p.caption} delay={Math.min(i, 4) * 0.06}>
            <div className="flex flex-col gap-1.5 py-8 pr-6">
              <span className="text-[clamp(36px,4vw,48px)] leading-none font-semibold tracking-[-0.04em]">
                {p.figure}
                {"accent" in p && <span className="text-accent">{p.accent}</span>}
              </span>
              <span className="text-[13.5px] text-ink-2">{p.caption}</span>
            </div>
          </Reveal>
        ))}
      </Shell>
    </section>
  );
}
