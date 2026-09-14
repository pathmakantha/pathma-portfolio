import { site } from "@/content/site";
import { Shell } from "./Section";
import { Reveal } from "./Reveal";
import { Arrow } from "./icons";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-21 overflow-hidden bg-bg-2 py-[clamp(60px,9vw,110px)]"
    >
      <div className="orb orb--footer pointer-events-none" aria-hidden />

      <Shell className="relative z-10">
        <Reveal>
          <h2 className="mb-5 max-w-[17ch] text-[clamp(30px,5.6vw,60px)] font-semibold tracking-[-0.04em]">
            Let&apos;s build something that ships.
          </h2>
        </Reveal>

        <Reveal delay={0.07}>
          <p className="mb-8 max-w-[54ch] text-[14.5px] text-ink-2">{site.pitch}</p>
        </Reveal>

        <Reveal delay={0.14}>
          <a
            href={`mailto:${site.email}`}
            className="underline-grow group inline-flex items-center gap-3 pb-1.5 text-[clamp(17px,2.6vw,26px)] font-medium tracking-[-0.025em]"
          >
            {site.email} <Arrow />
          </a>
        </Reveal>

        <div className="mt-[clamp(50px,8vw,86px)] flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 border-t border-line pt-5.5 pb-8">
          <p className="font-mono text-[10.5px] text-muted">
            {site.name} — {site.location}
          </p>
          <p className="font-mono text-[10.5px] text-muted">
            Available for remote work · {site.timezone}
          </p>
        </div>
      </Shell>
    </section>
  );
}
