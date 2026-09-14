import { certifications, education, type Entry } from "@/content/background";
import { Heading, Shell } from "./Section";
import { Reveal } from "./Reveal";

function Rows({ entries }: { entries: readonly Entry[] }) {
  return (
    <Reveal>
      {entries.map((e) => (
        <div key={e.title} className="border-t border-line py-3.5 first:border-t-0 first:pt-0">
          <h3 className="text-[14.5px] leading-snug font-medium">{e.title}</h3>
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
          <Heading title="Education" sub="Six years of computing study in Russia." />
          <Rows entries={education} />
        </div>
        <div>
          <Heading title="Certifications" sub="Kept short — the ones that still say something." />
          <Rows entries={certifications} />
        </div>
      </Shell>
    </section>
  );
}
