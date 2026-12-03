import Image from "next/image";
import { earlier, projects, type Project } from "@/content/projects";
import { Heading, Shell } from "./Section";
import { Reveal } from "./Reveal";
import { Arrow } from "./icons";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex min-w-0 flex-1 flex-col overflow-clip rounded-[18px] border border-line bg-card">
      {project.image && (
        <div className="relative aspect-[16/9] overflow-clip border-b border-line bg-bg-2">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1280px) 588px, (min-width: 768px) 46vw, 92vw"
            className="project-image-motion object-contain"
          />
        </div>
      )}

      <div className="flex grow flex-col gap-4 p-[clamp(20px,3vw,32px)]">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs text-muted">
            {[project.kind, project.meta].filter(Boolean).join(" · ")}
          </p>
          <h3 className="text-[clamp(25px,3vw,36px)] leading-tight font-semibold tracking-[-0.035em]">
            {project.name}
          </h3>
          {project.role && <p className="text-sm font-medium text-accent">{project.role}</p>}
          <p className="max-w-[60ch] text-[15px] leading-relaxed text-ink-2">{project.description}</p>
        </div>

        <ul aria-label={`${project.name} technologies`} className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-md border border-line-2 px-2 py-1 font-mono text-[11px] text-ink-2">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 border-t border-line pt-1">
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} source on GitHub (opens in a new tab)`}
              className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline"
            >
              View source <Arrow />
            </a>
          )}
          {project.href && (
            <a
              href={project.href}
              className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline"
            >
              {project.href.startsWith("#") ? "Read the case study" : "View project"} <Arrow />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" data-tone="1" className="scroll-mt-20 border-b border-line">
      <Shell className="py-[clamp(64px,8vw,104px)]">
        <Heading
          index="02"
          eyebrow="Selected work"
          title="Projects and case studies"
          meta={`${projects.length} featured projects`}
        />

        <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index % 2 === 0 ? 0 : 0.07} className="flex min-w-0">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <div className="mt-14">
          <Reveal className="mb-6">
            <h3 className="text-lg font-semibold">Earlier work</h3>
          </Reveal>

          <Reveal className="flex flex-col">
            {earlier.map((p) => (
              <article
                key={p.name}
                className="grid grid-cols-1 gap-1.5 border-t border-line py-4 sm:grid-cols-[minmax(0,280px)_minmax(0,1fr)] sm:items-baseline sm:gap-8"
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h4 className="text-[15px] font-medium">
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
                  </h4>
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
