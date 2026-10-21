import Image from "next/image";
import { earlier, projects, type Project } from "@/content/projects";
import { Heading, Shell } from "./Section";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";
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

/** The lead project gets the room to be read rather than skimmed. */
function FeaturedCard({ project, index }: { project: Project; index: string }) {
  return (
    <SpotlightCard padded>
      <div className="relative z-10 flex flex-wrap items-stretch gap-x-12 gap-y-8">
        <div className="flex min-w-0 flex-[1_1_340px] flex-col justify-between gap-7">
          <div className="flex flex-col gap-3.5">
            <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.06em] text-muted">
              <span>{index}</span>
              <span aria-hidden className="h-px w-6 bg-line-2" />
              <span className="uppercase">
                Featured{project.kind ? ` · ${project.kind}` : ""}
              </span>
            </p>
            <Title
              project={project}
              className="text-[clamp(28px,3.4vw,44px)] leading-none font-semibold tracking-[-0.035em]"
            />
            {project.role && (
              <p className="font-mono text-[11.5px] tracking-[0.02em] text-accent">{project.role}</p>
            )}
            <p className="max-w-[46ch] text-[15px] text-pretty text-ink-2">{project.description}</p>
            {project.highlights && <Chips items={project.highlights} tone="fact" />}
          </div>
          <Chips items={project.tags} />
        </div>

        {project.image && (
          <div className="relative min-h-[260px] min-w-0 flex-[1.3_1_380px] overflow-hidden rounded-xl border border-line bg-bg-2">
            <Image
              src={project.image}
              alt={`${project.name} interface`}
              fill
              sizes="(max-width: 900px) 100vw, 640px"
              className="object-cover"
              priority
            />
          </div>
        )}
      </div>
    </SpotlightCard>
  );
}

function GridCard({ project, index }: { project: Project; index: string }) {
  return (
    <SpotlightCard>
      {project.image && (
        <div className="relative z-10 mb-4 aspect-[16/9] w-full overflow-hidden rounded-lg border border-line bg-bg-2">
          <Image
            src={project.image}
            alt={`${project.name} interface`}
            fill
            sizes="(max-width: 900px) 100vw, 420px"
            className="object-cover"
          />
        </div>
      )}
      <div className="relative z-10 flex items-center justify-between gap-3 font-mono text-[11px] tracking-[0.06em] text-muted">
        <span>{index}</span>
        <span className="uppercase">{project.kind ?? project.meta}</span>
      </div>
      <Title
        project={project}
        className="relative z-10 mt-2.5 text-[20px] font-semibold tracking-[-0.02em]"
      />
      {project.role && (
        <p className="relative z-10 mt-1.5 font-mono text-[10.5px] text-accent">{project.role}</p>
      )}
      <p className="relative z-10 mt-2 grow text-[13.5px] text-ink-2">{project.description}</p>
      {project.highlights && (
        <div className="mt-3">
          <Chips items={project.highlights} tone="fact" />
        </div>
      )}
      <div className="mt-3">
        <Chips items={project.tags} />
      </div>
    </SpotlightCard>
  );
}

export function Work() {
  const [lead, ...rest] = projects;

  return (
    <section id="work" className="scroll-mt-20 border-b border-line">
      <Shell className="py-[clamp(64px,8vw,104px)]">
        <Heading
          index="01"
          eyebrow="Selected work"
          title="Things I've built, end to end."
          meta={`${projects.length + earlier.length} projects · 2019 — now`}
        />

        <div className="flex flex-col gap-3.5">
          {lead && (
            <Reveal>
              <FeaturedCard project={lead} index="01" />
            </Reveal>
          )}

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.name} delay={Math.min(i, 4) * 0.07}>
                <GridCard project={p} index={String(i + 2).padStart(2, "0")} />
              </Reveal>
            ))}
          </div>
        </div>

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
