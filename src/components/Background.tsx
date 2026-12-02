import { certifications, publicEducation, type Entry } from "@/content/background";
import { languages } from "@/content/site";
import { Heading, Shell } from "./Section";
import { Reveal } from "./Reveal";

function Label({ children }: { children: string }) {
  return (
    <p className="pb-3.5 font-mono text-[11px] tracking-[0.06em] text-muted uppercase">{children}</p>
  );
}

function EducationRows({ entries }: { entries: readonly Entry[] }) {
  return (
    <>
      {entries.map((e) => (
        <div key={e.title} className="flex flex-col gap-1 border-t border-line py-4.5">
          <h3 className="flex flex-wrap items-center gap-2 text-[16px] font-medium">
            {e.title}
            {e.highlight && (
              <span className="rounded border border-accent/30 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.1em] text-accent uppercase">
                {e.highlight}
              </span>
            )}
          </h3>
          <p className="text-[13.5px] text-ink-2">{e.org}</p>
          <p className="font-mono text-[11px] text-muted">{e.detail}</p>
        </div>
      ))}
    </>
  );
}

function CertRows({ entries }: { entries: readonly Entry[] }) {
  return (
    <>
      {entries.map((e) => (
        <div
          key={e.title}
          className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-line py-4.5"
        >
          <div className="flex min-w-0 flex-col gap-1">
            <h3 className="text-[16px] font-medium">{e.title}</h3>
            <p className="text-[13.5px] text-ink-2">{e.org}</p>
          </div>
          <p className="pt-1 font-mono text-[11px] text-muted">{e.detail}</p>
        </div>
      ))}
    </>
  );
}

export function Background() {
  return (
    <section id="background" data-tone="2" className="scroll-mt-20 border-b border-line">
      <Shell className="py-[clamp(64px,8vw,104px)]">
        <Heading
          index="05"
          eyebrow="Background"
          title="Six years of computing education in Russia."
          meta="HSE University · MADI"
        />

        <div className="grid grid-cols-1 items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,320px)]">
          <Reveal>
            <Label>Education</Label>
            <EducationRows entries={publicEducation} />
          </Reveal>

          <Reveal delay={0.07}>
            <Label>Certifications</Label>
            <CertRows entries={certifications} />
          </Reveal>

          <Reveal delay={0.14}>
            <aside
              aria-labelledby="lang-h"
              className="flex flex-col gap-5 rounded-[14px] border border-line bg-bg p-6"
            >
              <div className="flex flex-col gap-1">
                <h3 id="lang-h" className="text-[18px] font-semibold tracking-[-0.02em]">
                  Languages
                </h3>
                <p className="text-[13px] text-ink-2">Three, all used in working life.</p>
              </div>
              <div className="flex flex-col">
                {languages.map((l) => (
                  <div
                    key={l.name}
                    className="flex flex-wrap items-baseline justify-between gap-x-3.5 gap-y-0.5 border-t border-line py-3.5"
                  >
                    <span
                      className={`text-[19px] font-medium ${l.name === "සිංහල" ? "font-sinhala" : ""}`}
                      {...(l.lang ? { lang: l.lang } : {})}
                    >
                      {l.name}
                    </span>
                    <span className="font-mono text-[10.5px] text-muted sm:text-right">
                      {l.level}
                    </span>
                  </div>
                ))}
              </div>
            </aside>
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}
