import { tiers } from "@/content/stack";
import { Heading, Shell } from "./Section";
import { Reveal } from "./Reveal";

const chipTone: Record<string, string> = {
  production: "border-tier-border bg-tier-bg text-tier-ink",
  working: "border-line bg-card text-ink-2",
  academic: "border-line bg-transparent text-muted",
};

export function Stack() {
  return (
    <section id="stack" className="scroll-mt-21 border-b border-line py-[clamp(60px,9vw,110px)]">
      <Shell>
        <Heading title="Stack" sub="Grouped by how far I've actually taken each one." />

        {tiers.map((tier, i) => (
          <Reveal key={tier.id} delay={Math.min(i, 4) * 0.07}>
            <div className="grid grid-cols-1 items-start gap-3 border-t border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[172px_minmax(0,1fr)] sm:gap-[clamp(14px,3vw,34px)]">
              <div>
                <h3 className="text-[13.5px] font-semibold">{tier.label}</h3>
                <p className="mt-0.5 text-[12.5px] leading-snug text-muted">{tier.note}</p>
              </div>

              <div className="flex flex-col gap-3">
                {tier.groups.map((group) => (
                  <div
                    key={group.label || tier.id}
                    className="grid grid-cols-1 gap-1.5 sm:grid-cols-[112px_minmax(0,1fr)] sm:items-baseline sm:gap-4"
                  >
                    {group.label && (
                      <h4 className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                        {group.label}
                      </h4>
                    )}
                    <ul className={`flex flex-wrap gap-1.5 ${group.label ? "" : "sm:col-span-2"}`}>
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className={`rounded-lg border px-2.5 py-1.5 text-[12.5px] transition-[border-color,color,transform] duration-200 hover:-translate-y-px hover:border-line-2 hover:text-ink ${chipTone[tier.id]}`}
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
      </Shell>
    </section>
  );
}
