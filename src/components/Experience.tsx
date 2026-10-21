import { experience } from "@/content/experience";
import { Heading, Shell } from "./Section";
import { Reveal } from "./Reveal";

/** Oldest first, so the three cards read left-to-right as a climb. */
const ladder = [...experience].reverse();

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-b border-line bg-bg-2">
      <Shell className="py-[clamp(64px,8vw,104px)]">
        <Heading
          index="02"
          eyebrow="Experience"
          title="One employer, two promotions, no gaps."
          meta="CodeScale (Pvt) Ltd. · Sri Lanka"
        />

        <div className="grid grid-cols-1 items-stretch gap-3.5 lg:grid-cols-3">
          {ladder.map((role, i) => {
            const current = i === ladder.length - 1;
            return (
              <Reveal key={role.title} delay={Math.min(i, 4) * 0.08}>
                <article
                  className={`flex h-full flex-col gap-4.5 rounded-[14px] border p-6 ${
                    current ? "border-line-2 bg-card" : "border-line bg-bg"
                  }`}
                >
                  {/* Fill grows with each rung — the promotion read at a glance. */}
                  <div className="rung" aria-hidden>
                    <span
                      style={{
                        width: `${((i + 1) / ladder.length) * 100}%`,
                        opacity: current ? 1 : 0.4 + i * 0.25,
                      }}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <p className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-[0.04em] text-muted">
                      {role.period.toUpperCase()}
                      {role.badge && (
                        <span
                          className={`rounded border px-1.5 py-px text-[9.5px] tracking-[0.1em] ${
                            role.badge.tone === "live"
                              ? "border-live/35 text-live"
                              : "border-accent/35 text-accent-2"
                          }`}
                        >
                          {role.badge.text.toUpperCase()}
                        </span>
                      )}
                    </p>
                    <h3 className="text-[20px] font-semibold tracking-[-0.02em]">{role.title}</h3>
                  </div>

                  <ul className="m-0 flex list-disc flex-col gap-1.5 pl-4 text-[13.5px] text-ink-2 marker:text-line-2">
                    {role.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Shell>
    </section>
  );
}
