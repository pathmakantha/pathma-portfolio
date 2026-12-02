import { tiers } from "@/content/stack";
import { Heading, Shell } from "./Section";
import { Reveal } from "./Reveal";

const DEPTH: Record<string, number> = { production: 3, working: 2, academic: 1 };

const chipTone: Record<string, string> = {
  production: "border-tier-border bg-tier-bg text-tier-ink",
  working: "border-line bg-card text-ink-2",
  academic: "border-line bg-transparent text-muted",
};

/** Three filled bars = production depth; one = university only. */
function Meter({ depth, label }: { depth: number; label: string }) {
  return (
    <span className="meter" role="img" aria-label={`${label}: depth ${depth} of 3`}>
      {[1, 2, 3].map((n) => (
        <i key={n} {...(n <= depth ? { "data-on": "" } : {})} />
      ))}
    </span>
  );
}

export function Stack() {
  return (
    <section id="stack" data-tone="1" className="scroll-mt-20 border-b border-line">
      <Shell className="py-[clamp(64px,8vw,104px)]">
        <Heading
          index="04"
          eyebrow="Stack"
          title="Grouped by how far I've actually taken each one."
        />

        <div className="grid grid-cols-1 items-start gap-x-12 gap-y-10 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <Reveal key={tier.id} delay={Math.min(i, 4) * 0.07}>
              <div className="flex flex-col gap-4.5">
                <div className="flex flex-col gap-2 border-b border-line pb-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[16px] font-semibold">{tier.label}</h3>
                    <Meter depth={DEPTH[tier.id] ?? 1} label={tier.label} />
                  </div>
                  <p className="text-[13px] text-ink-2">{tier.note}</p>
                </div>

                <div className="flex flex-col gap-3.5">
                  {tier.groups.map((group) => (
                    <div key={group.label || tier.id} className="flex flex-col gap-2">
                      {group.label && (
                        <h4 className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                          {group.label}
                        </h4>
                      )}
                      <ul className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className={`rounded-lg border px-2.5 py-1.5 text-[12.5px] ${chipTone[tier.id]}`}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Shell>
    </section>
  );
}
