import { experience, progression } from "@/content/experience";
import { Heading, Shell } from "./Section";
import { Reveal } from "./Reveal";

/**
 * The promotion ladder, stated as a ladder. Three titles at one employer is the
 * single strongest signal on the page, and a recruiter should read it without
 * parsing three sets of dates.
 */
function Progression() {
  return (
    <Reveal className="mb-9">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-2.5">
        {progression.map((step, i) => {
          const current = i === progression.length - 1;
          return (
            <li key={step} className="flex items-center gap-2">
              {i > 0 && (
                <span aria-hidden className="font-mono text-[13px] text-muted">
                  →
                </span>
              )}
              <span
                className={`rounded-full border px-3 py-1.5 text-[12.5px] whitespace-nowrap ${
                  current
                    ? "border-live/35 bg-live/8 font-medium text-ink"
                    : "border-line-2 text-ink-2"
                }`}
              >
                {step}
              </span>
            </li>
          );
        })}
      </ol>
    </Reveal>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-21 border-b border-line py-[clamp(60px,9vw,110px)]"
    >
      <Shell>
        <Heading
          title="Experience"
          sub="One employer, two promotions, no gaps — 3+ years of production software engineering."
        />

        <Progression />

        <div className="flex flex-col">
          {experience.map((role, i) => (
            <Reveal key={role.title} delay={Math.min(i, 4) * 0.07}>
              <div className="grid grid-cols-1 gap-2 border-t border-line py-5.5 transition-colors duration-300 first:border-t-0 hover:bg-gradient-to-r hover:from-accent/[0.035] hover:to-transparent hover:to-45% sm:grid-cols-[168px_minmax(0,1fr)] sm:gap-[clamp(14px,3vw,38px)]">
                <p className="pt-0.5 font-mono text-[11px] whitespace-nowrap text-muted">
                  {role.period}
                </p>

                <div>
                  <h3 className="text-[16.5px] font-semibold tracking-[-0.028em]">{role.title}</h3>

                  <p className="mt-1 flex flex-wrap items-center gap-2 text-[13.5px] text-ink-2">
                    {role.company}
                    {role.badge && (
                      <span
                        className={`rounded border px-1.5 py-0.5 font-mono text-[9px] tracking-[0.1em] uppercase ${
                          role.badge.tone === "live"
                            ? "border-live/30 text-live"
                            : "border-accent/30 text-accent"
                        }`}
                      >
                        {role.badge.text}
                      </span>
                    )}
                  </p>

                  <ul className="mt-3 list-disc pl-4 text-[13.5px] text-ink-2 marker:text-line-2">
                    {role.points.map((p) => (
                      <li key={p} className="mb-1.5">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Shell>
    </section>
  );
}
