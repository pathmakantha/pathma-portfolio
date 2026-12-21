import Image from "next/image";
import { projects } from "@/content/projects";
import { Shell } from "./Section";
import { Arrow } from "./icons";
import { Magnetic } from "./motion/Magnetic";
import { Reveal } from "./Reveal";

export function Assemble() {
  const build = projects.find((project) => project.architecture && project.states && project.screens);
  if (!build?.architecture || !build.states || !build.screens) return null;

  const toneClass = {
    ok: "border-live/40 text-live",
    warn: "border-accent/45 text-accent",
    urgent: "border-line-2 text-ink",
  } as const;

  return (
    <section
      id="build"
      data-tone="1"
      className="relative scroll-mt-20 overflow-hidden border-b border-line"
    >
      <Shell className="py-[clamp(64px,8vw,104px)]">
        <div className="flex flex-col gap-y-12 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:items-center lg:gap-x-16">
          <div className="flex flex-col gap-7">
            <div className="flex flex-col gap-3">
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
                  className="rounded-md border border-line-2 px-2.5 py-1 font-mono text-[11px] text-ink-2"
                >
                  {t}
                </li>
              ))}
            </ul>

            <ol className="relative m-0 flex list-none flex-col gap-3 p-0 before:absolute before:top-3 before:bottom-3 before:left-[7px] before:w-px before:bg-line-2">
              {build.architecture.map((a) => (
                <li
                  key={a.layer}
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
                The app calculates urgency from service and expiry records
              </p>
              <ul className="flex flex-wrap gap-2">
                {build.states.map((s) => (
                  <li
                    key={s.label}
                    className={`rounded-md border px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] ${toneClass[s.tone]}`}
                  >
                    {s.label}
                  </li>
                ))}
              </ul>
            </div>

            {build.repo && (
              <div className="pt-1">
                <Magnetic>
                  <a
                    href={build.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-solid px-6 py-3.5 text-sm font-medium text-on-solid transition-colors duration-200 hover:bg-solid-hover"
                  >
                    View {build.name} source <Arrow />
                  </a>
                </Magnetic>
              </div>
            )}
          </div>

          <ul aria-label={`${build.name} screenshots`} className="m-0 grid grid-cols-1 items-start gap-3 p-0 sm:grid-cols-2">
            {build.screens.map((screen, index) => (
              <li key={screen.src} className={index === 0 ? "min-w-0 sm:col-span-2" : "min-w-0"}>
                <Reveal delay={index * 0.08}>
                  <a
                    href={screen.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open full-size screenshot: ${screen.alt} (opens in a new tab)`}
                    className="relative block aspect-[1363/936] overflow-hidden rounded-xl border border-line-2 bg-card hover:border-accent"
                  >
                    <Image
                      src={screen.src}
                      alt={screen.alt}
                      fill
                      sizes={index === 0 ? "(min-width: 1024px) 45vw, 95vw" : "(min-width: 1024px) 23vw, (min-width: 640px) 47vw, 95vw"}
                      className="object-cover"
                    />
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Shell>
    </section>
  );
}
