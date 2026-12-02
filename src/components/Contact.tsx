import { site } from "@/content/site";
import { Shell } from "./Section";
import { Reveal } from "./Reveal";
import { Magnetic } from "./motion/Magnetic";
import { Parallax } from "./motion/Parallax";
import { RevealText } from "./motion/RevealText";
import { Arrow } from "./icons";

/**
 * The closing frame. The heading is the largest type on the page and arrives
 * line by line behind a mask, so the last thing a reader sees resolves rather
 * than simply appearing.
 */
export function Contact() {
  return (
    <section
      id="contact"
      data-tone="2"
      className="relative scroll-mt-20 overflow-hidden"
    >
      {/* Depth 2 — the grid drifts against the type as the section closes. */}
      <Parallax depth={2} aria-hidden className="pointer-events-none absolute inset-0">
        <div className="rules absolute inset-0" />
      </Parallax>

      <Shell className="relative z-10 pt-[clamp(72px,10vw,120px)]">
        <Reveal className="mb-7">
          <p className="font-mono text-[12px] tracking-[0.06em] text-accent">06 — CONTACT</p>
        </Reveal>

        <RevealText
          as="h2"
          stagger={0.1}
          className="mb-7 max-w-[14ch] text-[clamp(36px,7vw,104px)] leading-[0.95] font-semibold tracking-[-0.05em] text-balance"
        >
          Let&apos;s build something that ships.
        </RevealText>

        <Reveal delay={0.07}>
          <p className="mb-8 max-w-[54ch] text-[16px] text-pretty text-ink-2">{site.pitch}</p>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4 pt-2">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-3 border-b-[1.5px] border-accent pb-1.5 text-[clamp(18px,2.6vw,30px)] font-medium tracking-[-0.025em] break-all"
            >
              {site.email} <Arrow />
            </a>
            <Magnetic strength={0.24}>
              <a
                href={site.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full border border-line-2 px-6 py-3.5 text-sm font-medium text-ink-2 transition-colors duration-200 hover:border-btn-border-hover hover:text-ink"
              >
                View CV <Arrow />
              </a>
            </Magnetic>
          </div>
        </Reveal>

        <footer className="mt-[clamp(56px,8vw,88px)] flex flex-wrap justify-between gap-x-6 gap-y-2.5 border-t border-line pt-5.5 pb-9 font-mono text-[11px] text-muted">
          <span>
            {site.name} — {site.location}
          </span>
          <span className="flex flex-wrap gap-x-5 gap-y-1">
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-ink"
            >
              LinkedIn
            </a>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-ink"
            >
              GitHub
            </a>
            <span>{site.timezone}</span>
          </span>
        </footer>
      </Shell>
    </section>
  );
}
