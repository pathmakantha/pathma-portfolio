import { experience } from "@/content/experience";
import { Heading, Shell } from "./Section";
import { StackedCards } from "./motion/StackedCards";

/** Oldest first, so the three cards read bottom-to-top as a climb. */
const ladder = [...experience].reverse();

/**
 * The three roles stack: each card sticks under the header while the next
 * rises over it and the one beneath recedes. Scrubbed, so scrolling back up
 * unwinds it exactly — see StackedCards, which runs this on desktop only.
 */
export function Experience() {
  return (
    <section id="experience" data-tone="2" className="scroll-mt-20 border-b border-line">
      <Shell className="py-[clamp(64px,8vw,104px)]">
        <Heading
          index="03"
          eyebrow="Experience"
          title="One employer, two promotions, no gaps."
          meta="CodeScale (Pvt) Ltd. · Sri Lanka"
        />

        <StackedCards>
          {ladder.map((role, i) => {
            const current = i === ladder.length - 1;
            return (
              <article
                key={role.title}
                data-stack-card
                className={`flex flex-col gap-5 rounded-[18px] border p-[clamp(22px,3vw,40px)] lg:sticky lg:mb-[20vh] lg:min-h-[320px] lg:last:mb-0 ${
                  current ? "border-line-2 bg-card" : "border-line bg-bg"
                }`}
                /* Each card sticks a little lower than the one before, so the
                   deck shows its edges instead of hiding them behind the top
                   card. `top` is ignored while the card is static on phones. */
                style={{ zIndex: i + 1, top: 96 + i * 20 }}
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

                <div className="flex flex-col gap-x-12 gap-y-5 lg:grid lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
                  <div className="flex flex-col gap-2">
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
                    <h3 className="text-[clamp(20px,2.4vw,30px)] font-semibold tracking-[-0.03em]">
                      {role.title}
                    </h3>
                  </div>

                  <ul className="m-0 flex list-disc flex-col gap-2 pl-4 text-[14px] text-ink-2 marker:text-line-2">
                    {role.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </StackedCards>
      </Shell>
    </section>
  );
}
