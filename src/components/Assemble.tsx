"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MODES } from "@/lib/media";
import { projects } from "@/content/projects";
import { Shell } from "./Section";
import { Arrow } from "./icons";
import { Magnetic } from "./motion/Magnetic";

/**
 * "How it's built" — the signature scroll sequence.
 *
 * Scroll drives one real project being assembled, in the order it was actually
 * built: the stack it is written in, the three layers it runs on, the states
 * its data model derives rather than stores, the screens that came out, and
 * then a link that genuinely opens the repository.
 *
 * Everything on screen is read from `projects.ts`. There is no step that
 * exists because it animates nicely — if the data for a step is not there, the
 * section does not render at all rather than invent one.
 *
 * Three modes:
 *   full    — pinned and scrubbed, so the sequence is reversible by scrolling back
 *   light   — no pin; each block simply reveals as it is reached
 *   reduced — fully assembled from the start, nothing moves
 */
export function Assemble() {
  const root = useRef<HTMLElement | null>(null);

  const build = projects.find((p) => p.architecture && p.states && p.screens);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      // An incoming deep link opens the finished case study. A timeline
      // scrubbed from zero would hide the content at the anchor.
      if (window.location.hash === "#build") return;

      const q = gsap.utils.selector(el);
      const steps = (name: string) => q(`[data-step="${name}"]`);
      const mm = gsap.matchMedia();

      // ── motion off: show the finished thing ───────────────────────────────
      mm.add(MODES.reduced, () => {
        gsap.set(q("[data-step]"), { autoAlpha: 1, x: 0, y: 0, scale: 1, rotate: 0 });
        gsap.set(q("[data-rail]"), { scaleY: 1 });
      });

      // ── desktop: pinned, scrubbed, reversible ─────────────────────────────
      mm.add(MODES.full, () => {
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=300%",
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(steps("title"), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.6 })
          .fromTo(
            steps("chip"),
            {
              autoAlpha: 0,
              y: 22,
              x: () => gsap.utils.random(-70, 70),
              rotate: () => gsap.utils.random(-10, 10),
            },
            { autoAlpha: 1, y: 0, x: 0, rotate: 0, duration: 0.5, stagger: 0.05 },
            "<0.15",
          )
          .fromTo(
            steps("layer"),
            { autoAlpha: 0, x: -44 },
            { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.2 },
            ">0.15",
          )
          .fromTo(
            q("[data-rail]"),
            { scaleY: 0 },
            { scaleY: 1, duration: 0.5, ease: "none", transformOrigin: "50% 0%" },
            "<",
          )
          .fromTo(
            steps("state"),
            { autoAlpha: 0, scale: 0.82 },
            { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.13 },
            ">0.1",
          )
          .fromTo(
            steps("screen"),
            { autoAlpha: 0, xPercent: 55, rotate: 7 },
            { autoAlpha: 1, xPercent: 0, rotate: 0, duration: 0.6, stagger: 0.16 },
            ">0.05",
          )
          .fromTo(steps("cta"), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.5 }, ">0.1");

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      // ── phone and tablet: no pin, nothing to scrub ────────────────────────
      mm.add(MODES.light, () => {
        const groups = ["title", "chip", "layer", "state", "screen", "cta"];
        const tweens = groups.map((name) =>
          gsap.fromTo(
            steps(name),
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.07,
              scrollTrigger: { trigger: steps(name)[0] ?? el, start: "top 88%", once: true },
            },
          ),
        );
        gsap.set(q("[data-rail]"), { scaleY: 1 });

        return () => {
          tweens.forEach((t) => {
            t.scrollTrigger?.kill();
            t.kill();
          });
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  // No architecture, states or screens on any project — render nothing rather
  // than a half-built sequence. See projects.ts for where those three go.
  if (!build?.architecture || !build.states || !build.screens) return null;

  const toneClass = {
    ok: "border-live/40 text-live",
    warn: "border-accent/45 text-accent",
    urgent: "border-line-2 text-ink",
  } as const;

  return (
    <section
      id="build"
      ref={root}
      data-tone="1"
      className="relative scroll-mt-20 overflow-hidden border-b border-line"
    >
      <Shell className="flex min-h-[640px] flex-col justify-center py-[clamp(64px,8vw,104px)] lg:min-h-screen lg:py-0">
        <div className="flex flex-col gap-y-12 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:items-center lg:gap-x-16">
          {/* ── left: what it is, what it runs on, what it works out ── */}
          <div className="flex flex-col gap-7">
            <div data-step="title" className="flex flex-col gap-3">
              <p className="font-mono text-[12px] tracking-[0.06em] text-accent">
                03 — HOW IT&apos;S BUILT
              </p>
              <h2 className="text-[clamp(30px,4vw,52px)] leading-[1.02] font-semibold tracking-[-0.04em]">
                {build.name}, layer by layer.
              </h2>
              {build.role && (
                <p className="font-mono text-[11.5px] tracking-[0.02em] text-accent">{build.role}</p>
              )}
            </div>

            <ul className="flex flex-wrap gap-1.5">
              {build.tags.map((t) => (
                <li
                  key={t}
                  data-step="chip"
                  className="rounded-md border border-line-2 px-2.5 py-1 font-mono text-[11px] text-ink-2"
                >
                  {t}
                </li>
              ))}
            </ul>

            <ol className="relative m-0 flex list-none flex-col gap-3 p-0">
              {/* The spine that draws itself down as the layers land. */}
              <span
                data-rail
                aria-hidden
                className="absolute top-3 bottom-3 left-[7px] w-px origin-top bg-line-2"
              />
              {build.architecture.map((a) => (
                <li
                  key={a.layer}
                  data-step="layer"
                  className="relative flex items-start gap-4 pl-6"
                >
                  <span
                    aria-hidden
                    className="absolute top-[7px] left-[3px] h-[9px] w-[9px] rounded-full border border-accent bg-bg"
                  />
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-[15px] font-medium">{a.layer}</span>
                    <span className="text-[13px] text-ink-2">{a.detail}</span>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex flex-col gap-2.5">
              <p className="font-mono text-[11px] tracking-[0.06em] text-muted uppercase">
                Status is derived from that model, not stored
              </p>
              <ul className="flex flex-wrap gap-2">
                {build.states.map((s) => (
                  <li
                    key={s.label}
                    data-step="state"
                    className={`rounded-md border px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] ${toneClass[s.tone]}`}
                  >
                    {s.label}
                  </li>
                ))}
              </ul>
            </div>

            {build.repo && (
              <div data-step="cta" className="pt-1">
                <Magnetic>
                  <a
                    href={build.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-solid px-6 py-3.5 text-sm font-medium text-on-solid transition-colors duration-200 hover:bg-solid-hover"
                  >
                    Open {build.repo.split("/").pop()} on GitHub <Arrow />
                  </a>
                </Magnetic>
              </div>
            )}
          </div>

          {/* ── right: what came out of it ── */}
          <ul className="m-0 flex w-full list-none items-end justify-center gap-1.5 p-0 sm:w-auto sm:gap-4">
            {build.screens.map((s) => (
              <li
                key={s.src}
                data-step="screen"
                className="relative aspect-[780/1688] w-[calc((100%-0.75rem)/3)] shrink-0 overflow-hidden rounded-[12px] border border-line-2 bg-card shadow-[0_30px_70px_-40px_rgb(0_0_0/0.55)] sm:h-[clamp(210px,38vh,400px)] sm:w-auto sm:rounded-[20px]"
              >
                <Image
                  src={s.src}
                  alt={`${build.name}: ${s.alt}`}
                  fill
                  sizes="(max-width: 1023px) 30vw, 200px"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
        </div>
      </Shell>
    </section>
  );
}
