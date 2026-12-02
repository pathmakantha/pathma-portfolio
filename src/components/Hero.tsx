"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { MODES, MOVING } from "@/lib/media";
import { Arrow, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { Magnetic } from "./motion/Magnetic";
import { Parallax } from "./motion/Parallax";
import { RevealText } from "./motion/RevealText";

/** Renders **bold** spans in the intro copy without pulling in a markdown parser. */
function Emphasised({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-medium text-ink">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

const secondaryCta =
  "group inline-flex items-center gap-2 rounded-full border border-line-2 px-5 py-3.5 text-sm font-medium text-ink-2 transition-[border-color,color] duration-200 hover:border-btn-border-hover hover:text-ink";

/**
 * The entrance.
 *
 * Order is deliberate: the status line, then the name line by line behind its
 * mask, then the lede, then the buttons, and the facts panel last — wiped open
 * from its own edge rather than faded in, so it reads as a frame opening and
 * not as one more block appearing.
 *
 * The server sends finished markup. The hidden start state comes from CSS
 * under `html[data-anim]` (see globals.css), which the blocking script in
 * layout.tsx arms and its 2.5s failsafe disarms — so a bundle that is blocked,
 * slow or broken costs the entrance and never the content.
 */
export function Hero() {
  const root = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add(MODES.reduced, () => {
        gsap.set(q("[data-hero]"), { autoAlpha: 1, y: 0, clipPath: "none" });
      });

      mm.add(MOVING, () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

        tl.fromTo(
          q('[data-hero="status"]'),
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.8 },
          0.05,
        )
          .fromTo(
            q('[data-hero="support"]'),
            { autoAlpha: 0, y: 16 },
            { autoAlpha: 1, y: 0, duration: 0.9 },
            0.62,
          )
          .fromTo(
            q('[data-hero="cta"]'),
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.6 },
            0.74,
          )
          .fromTo(
            q('[data-hero="cta"] > *'),
            { y: 14 },
            { y: 0, duration: 0.7, stagger: 0.06 },
            0.74,
          )
          .fromTo(
            q('[data-hero="facts"]'),
            { autoAlpha: 0, clipPath: "inset(0% 0% 100% 0%)" },
            { autoAlpha: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 1.1 },
            0.52,
          )
          .fromTo(
            q('[data-hero="fact-row"]'),
            { autoAlpha: 0, y: 10 },
            { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.055 },
            0.78,
          );

        return () => {
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      data-tone="2"
      className="relative overflow-hidden border-b border-line"
    >
      {/* Depth 1 — furthest back, barely moves. */}
      <Parallax depth={1} fromTop aria-hidden className="pointer-events-none absolute inset-0">
        <div className="rules absolute inset-0" />
      </Parallax>

      {/* Depth 2 — the middle plane. */}
      <Parallax depth={2} fromTop aria-hidden className="pointer-events-none absolute inset-0">
        <div className="measure absolute inset-0" />
      </Parallax>

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-[var(--pad)] pt-10 pb-9 lg:gap-12 lg:pt-[clamp(56px,9vw,88px)] lg:pb-16">
        <div className="flex flex-col gap-5">
          {/* All three greetings at once: the trilingual fact is the point, and
              a rotation hides two thirds of it at any given moment. */}
          <div
            data-gsap
            data-hero="status"
            className="flex flex-wrap items-center gap-x-7 gap-y-2.5 font-mono text-[12px] tracking-[0.04em] text-ink-2"
          >
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line-2 bg-card px-3 py-[7px]">
              <span
                aria-hidden
                className="h-[7px] w-[7px] rounded-full bg-live shadow-[0_0_0_4px_rgb(91_224_168/0.14)]"
              />
              {site.availability}
            </span>
            <span className="flex flex-wrap items-center gap-2">
              Hi, I&apos;m
              <span aria-hidden className="text-line-2">
                /
              </span>
              <span lang="si" className="font-sinhala text-[13px]">
                ආයුබෝවන්, මම
              </span>
              <span aria-hidden className="text-line-2">
                /
              </span>
              <span lang="ru">Здравствуйте, я</span>
            </span>
          </div>

          <RevealText
            as="h1"
            immediate
            delay={0.18}
            stagger={0.09}
            className="text-[clamp(44px,10.5vw,160px)] leading-[0.9] font-bold tracking-[-0.05em] text-balance"
          >
            {site.first}
            <br />
            <span className="font-normal text-name-2">{site.last}</span>
            <span className="text-accent">.</span>
          </RevealText>
        </div>

        <div className="flex flex-wrap items-start gap-x-16 gap-y-10">
          <div className="flex min-w-0 flex-[2_1_480px] flex-col gap-5 lg:gap-7">
            <RevealText
              as="p"
              immediate
              delay={0.44}
              className="max-w-[36ch] text-[clamp(19px,2vw,26px)] leading-[1.4] tracking-[-0.015em] text-pretty text-ink-lead"
            >
              <Emphasised text={site.intro[0]} />
            </RevealText>

            <p data-gsap data-hero="support" className="max-w-[52ch] text-[15px] text-ink-2">
              <Emphasised text={site.intro[1]} />
            </p>

            {/* Recruiter-first order: the CV, then the code, then the profile,
                then a way to reach him. */}
            <div data-gsap data-hero="cta" className="flex flex-wrap gap-2.5">
              <Magnetic>
                <a
                  href={site.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-solid px-6 py-3.5 text-sm font-medium text-on-solid transition-colors duration-200 hover:bg-solid-hover"
                >
                  View CV <Arrow />
                </a>
              </Magnetic>
              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryCta}
              >
                <GitHubIcon className="h-3.5 w-3.5" /> GitHub
              </a>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryCta}
              >
                <LinkedInIcon className="h-3.5 w-3.5" /> LinkedIn
              </a>
              <a href={`mailto:${site.email}`} className={secondaryCta}>
                <MailIcon className="h-3.5 w-3.5" /> Email
              </a>
            </div>
          </div>

          {/* Depth 3 — nearest the viewer, travels furthest.
              The screener's checklist, answered without scrolling. */}
          <Parallax depth={3} fromTop className="flex min-w-0 flex-[1_1_320px]">
            <dl
              data-gsap
              data-hero="facts"
              className="m-0 flex w-full flex-col rounded-[14px] border border-line bg-card px-5 py-1.5"
            >
              {site.facts.map((f, i) => (
                <div
                  key={f.label}
                  data-hero="fact-row"
                  className={`flex flex-wrap justify-between gap-x-4 gap-y-1 py-3.5 ${
                    i < site.facts.length - 1 ? "border-b border-line" : ""
                  }`}
                >
                  <dt className="pt-0.5 font-mono text-[11px] tracking-[0.06em] text-muted uppercase">
                    {f.label}
                  </dt>
                  <dd className="m-0 text-sm sm:text-right">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
