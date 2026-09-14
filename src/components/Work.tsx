import Image from "next/image";
import { earlier, projects, type Project } from "@/content/projects";
import { Heading, Shell } from "./Section";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";
import { Arrow } from "./icons";

function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="relative z-10 mt-3 flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-[5px] border border-line-2 px-[7px] py-[3px] font-mono text-[10px] text-muted"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Wraps the card body in a link only when there is somewhere real to go. */
function Title({ project }: { project: Project }) {
  const destination = project.href ?? project.repo;
  const label = project.href ? "View project" : "View source on GitHub";

  if (!destination) {
    return (
      <h3 className="text-[17px] font-semibold tracking-[-0.02em]">
        {project.name}
      </h3>
    );
  }

  return (
    <h3 className="text-[17px] font-semibold tracking-[-0.02em]">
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

function FeaturedCard({ project }: { project: Project }) {
  return (
    <SpotlightCard>
      {project.image && (
        <div className="relative z-10 mb-4 aspect-[16/9] w-full overflow-hidden rounded-lg border border-line bg-bg-2">
          <Image
            src={project.image}
            alt={`${project.name} interface`}
            fill
            sizes="(max-width: 900px) 100vw, 520px"
            className="object-cover"
          />
        </div>
      )}

      <div className="relative z-10 flex items-start justify-between gap-3.5">
        <Title project={project} />
        <span className="shrink-0 pt-0.5 font-mono text-[10.5px] whitespace-nowrap text-muted">
          {project.meta}
        </span>
      </div>

      {project.role && (
        <p className="relative z-10 mt-1.5 font-mono text-[10.5px] tracking-[0.02em] text-accent">
          {project.role}
        </p>
      )}

      <p className="relative z-10 mt-2 text-[13.5px] text-ink-2">
        {project.description}
      </p>

      <Tags items={project.tags} />
    </SpotlightCard>
  );
}

export function Work() {
  return (
    <section
      id="work"
      className="scroll-mt-21 border-b border-line py-[clamp(60px,9vw,110px)]"
    >
      <Shell>
        <Heading
          title="Featured work"
          sub="Mobile, web and a browser extension."
        />

        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={Math.min(i, 4) * 0.07}>
              <FeaturedCard project={p} />
            </Reveal>
          ))}
        </div>

        <div className="mt-13">
          <Heading
            title="Earlier work"
            sub="University projects and earlier builds."
          />

          <Reveal className="flex flex-col">
            {earlier.map((p) => (
              <article
                key={p.name}
                className="group grid grid-cols-1 gap-1.5 border-t border-line py-4 first:border-t-0 first:pt-0 sm:grid-cols-[minmax(0,260px)_minmax(0,1fr)] sm:items-baseline sm:gap-6"
              >
                <div className="flex items-baseline gap-3">
                  <h3 className="text-[14.5px] font-medium">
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
                    {p.meta}
                  </span>
                </div>

                <div>
                  <p className="text-[13.5px] text-ink-2">{p.description}</p>
                  <p className="mt-1.5 font-mono text-[10.5px] text-muted">
                    {p.tags.join(" · ")}
                  </p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}
