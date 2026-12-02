import Image from "next/image";
import { earlier, projects, type Project } from "@/content/projects";
import { Heading, Shell } from "./Section";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";
import { ExpandMedia } from "./motion/ExpandMedia";
import { HorizontalGallery } from "./motion/HorizontalGallery";
import { Arrow } from "./icons";

function Chips({ items, tone = "tag" }: { items: readonly string[]; tone?: "tag" | "fact" }) {
  return (
    <ul className="relative z-10 flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li
          key={t}
          className={
            tone === "fact"
              ? "rounded-md border border-accent/25 bg-accent/[0.06] px-2 py-1 text-[11.5px] font-medium text-ink-2"
              : "rounded-md border border-line-2 px-2.5 py-1 font-mono text-[11px] text-ink-2"
          }
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Wraps the card body in a link only when there is somewhere real to go. */
function Title({ project, className }: { project: Project; className: string }) {
  const destination = project.href ?? project.repo;
  const label = project.href ? "View project" : "View source on GitHub";

  if (!destination) return <h3 className={className}>{project.name}</h3>;

  return (
    <h3 className={className}>
      <a
        href={destination}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.name} — ${label}`}
        className="after:absolute after:inset-0 after:content-['']"
      >
        {project.name} <Arrow />
      </a>
    </h3>
  );
}

/**
 * One card per project, all four the same size and all carrying the same
 * depth of detail. The rail they sit in scrolls sideways under a pin on
 * desktop and swipes natively everywhere else — see HorizontalGallery.
 */
function ProjectCard({ project, index }: { project: Project; index: string }) {
  return (
    <div
      data-h-card
      className="group w-[82vw] max-w-[520px] shrink-0 snap-start sm:w-[62vw] lg:w-[520px]"
    >
      <SpotlightCard padded>
        <div className="relative z-10 flex h-full flex-col gap-5">
          <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.06em] text-muted">
            <span>{index}</span>
            <span aria-hidden className="h-px w-6 bg-line-2" />
            <span className="uppercase">{project.kind ?? project.meta}</span>
          </p>

          {project.image && (
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-line bg-bg-2">
              <Image
                src={project.image}
                alt={`${project.name} interface`}
                fill
                sizes="(max-width: 640px) 82vw, (max-width: 1023px) 62vw, 520px"
                className="object-cover motion-safe:transition-transform motion-safe:duration-[600ms] motion-safe:ease-out group-hover:scale-[1.045]"
                priority={index === "01"}
              />
            </div>
          )}

          <div className="flex flex-col gap-2.5">
            <Title
              project={project}
              className="text-[clamp(22px,2.4vw,30px)] leading-none font-semibold tracking-[-0.03em]"
            />
            {project.role && (
              <p className="font-mono text-[11px] tracking-[0.02em] text-accent">{project.role}</p>
            )}
            <p className="text-[13.5px] text-pretty text-ink-2">{project.description}</p>
          </div>

          {project.highlights && <Chips items={project.highlights} tone="fact" />}
          <div className="mt-auto pt-1">
            <Chips items={project.tags} />
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}

export function Work() {
  // Only art composed as a whole 16:9 picture can carry the full-bleed frame.
  const lead = projects.find((p) => p.wide && p.image);

  return (
    <section id="work" data-tone="1" className="scroll-mt-20 border-b border-line">
      <Shell className="pt-[clamp(64px,8vw,104px)]">
        <Heading
          index="01"
          eyebrow="Selected work"
          title="Things I've built, end to end."
          meta={`${projects.length + earlier.length} projects · 2019 — now`}
        />
      </Shell>

      {/* The frame opens on the lead project as you scroll into the section.
          Full width, so it has to sit outside the Shell. */}
      {lead?.image && (
        <div className="mb-[clamp(48px,6vw,80px)]">
          <ExpandMedia
            src={lead.image}
            alt={`${lead.name} interface`}
            caption={`${lead.name} — ${lead.kind ?? lead.meta}`}
          />
        </div>
      )}

      <Shell className="pb-[clamp(64px,8vw,104px)]">
        <HorizontalGallery label="Selected projects">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={String(i + 1).padStart(2, "0")} />
          ))}
        </HorizontalGallery>

        <div className="mt-14">
          <Reveal className="mb-6">
            <p className="font-mono text-[11px] tracking-[0.06em] text-muted uppercase">
              Earlier work
            </p>
          </Reveal>

          <Reveal className="flex flex-col">
            {earlier.map((p) => (
              <article
                key={p.name}
                className="grid grid-cols-1 gap-1.5 border-t border-line py-4 sm:grid-cols-[minmax(0,280px)_minmax(0,1fr)] sm:items-baseline sm:gap-8"
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-[15px] font-medium">
                    {p.repo ? (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors duration-200 hover:text-accent"
                      >
                        {p.name} <Arrow />
                      </a>
                    ) : (
                      p.name
                    )}
                  </h3>
                  <span className="font-mono text-[10.5px] text-muted">
                    {p.kind ? `${p.kind} · ${p.meta}` : p.meta}
                  </span>
                </div>
                <div>
                  <p className="text-[13.5px] text-ink-2">{p.description}</p>
                  <p className="mt-1.5 font-mono text-[10.5px] text-muted">{p.tags.join(" · ")}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}
