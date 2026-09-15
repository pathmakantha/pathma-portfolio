import { certifications, publicEducation, type Entry } from "@/content/background";
import { languages } from "@/content/site";
import { Heading, Shell } from "./Section";
import { Reveal } from "./Reveal";

function Rows({ entries }: { entries: readonly Entry[] }) {
  return (
    <Reveal>
      {entries.map((e) => (
        <div key={e.title} className="border-t border-line py-3.5 first:border-t-0 first:pt-0">
          <h3 className="flex flex-wrap items-center gap-2 text-[14.5px] leading-snug font-medium">
            {e.title}
            {e.highlight && (
              <span className="rounded border border-accent/30 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.1em] text-accent uppercase">
                {e.highlight}
              </span>
            )}
          </h3>
          <p className="mt-0.5 text-[13px] text-ink-2">{e.org}</p>
          <p className="mt-1.5 font-mono text-[10.5px] text-muted">{e.detail}</p>
        </div>
      ))}
    </Reveal>
  );
}

export function Background() {
  return (
    <section
      id="background"
      className="scroll-mt-21 border-b border-line py-[clamp(60px,9vw,110px)]"
    >
      <Shell className="grid grid-cols-1 items-start gap-[clamp(34px,5vw,64px)] lg:grid-cols-2">
        <div>
          <Heading
            title="Education"
            sub="Six years of computing education in Russia, including an M.Sc. from HSE University."
          />
          <Rows entries={publicEducation} />
        </div>

        <div>
          <Heading title="Certifications" sub="Kept short — the ones that still say something." />
          <Rows entries={certifications} />

          <div className="mt-11">
            <Heading title="Languages" sub="Three, all used in working life." />
            <Reveal>
              {languages.map((l) => (
                <div
                  key={l.name}
                  className="flex flex-wrap items-baseline justify-between gap-x-3.5 gap-y-0.5 border-t border-line py-2.5 first:border-t-0 first:pt-0"
                >
                  <span className="text-sm font-medium">{l.name}</span>
                  <span className="font-mono text-[10.5px] text-muted sm:text-right">
                    {l.level}
                  </span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </Shell>
    </section>
  );
}
