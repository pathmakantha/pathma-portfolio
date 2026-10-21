import { site } from "@/content/site";
import { Arrow, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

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
  "group inline-flex items-center gap-2 rounded-full border border-line-2 px-5 py-3.5 text-sm font-medium text-ink-2 transition-[transform,border-color,color] duration-200 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-0.5 hover:border-btn-border-hover hover:text-ink";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line bg-bg-2">
      <div className="rules pointer-events-none" aria-hidden />

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col gap-14 px-[var(--pad)] pt-[clamp(56px,9vw,88px)] pb-[clamp(48px,7vw,72px)]">
        <div className="flex flex-col gap-5">
          {/* All three greetings at once: the trilingual fact is the point, and
              a rotation hides two thirds of it at any given moment. */}
          <div
            data-reveal
            data-enter
            style={{ transitionDelay: "0.04s" }}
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

          <h1
            data-reveal
            data-enter
            style={{ transitionDelay: "0.1s" }}
            className="text-[clamp(44px,10.5vw,160px)] leading-[0.9] font-bold tracking-[-0.05em] text-balance"
          >
            {site.first}
            <br />
            <span className="font-normal text-name-2">{site.last}</span>
            <span className="text-accent">.</span>
          </h1>
        </div>

        <div className="flex flex-wrap items-start gap-x-16 gap-y-10">
          <div className="flex min-w-0 flex-[2_1_480px] flex-col gap-8">
            <p
              data-reveal
              data-enter
              style={{ transitionDelay: "0.18s" }}
              className="max-w-[36ch] text-[clamp(19px,2vw,26px)] leading-[1.4] tracking-[-0.015em] text-pretty text-ink-lead"
            >
              <Emphasised text={site.intro[0]} />
            </p>

            <p
              data-reveal
              data-enter
              style={{ transitionDelay: "0.24s" }}
              className="max-w-[52ch] text-[15px] text-ink-2"
            >
              <Emphasised text={site.intro[1]} />
            </p>

            {/* Recruiter-first order: the CV, then the code, then the profile,
                then a way to reach him. */}
            <div
              data-reveal
              data-enter
              style={{ transitionDelay: "0.3s" }}
              className="flex flex-wrap gap-2.5"
            >
              <a
                href={site.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-solid px-6 py-3.5 text-sm font-medium text-on-solid transition-[transform,background-color] duration-200 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-0.5 hover:bg-solid-hover"
              >
                View CV <Arrow />
              </a>
              <a href={site.links.github} target="_blank" rel="noopener noreferrer" className={secondaryCta}>
                <GitHubIcon className="h-3.5 w-3.5" /> GitHub
              </a>
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className={secondaryCta}>
                <LinkedInIcon className="h-3.5 w-3.5" /> LinkedIn
              </a>
              <a href={`mailto:${site.email}`} className={secondaryCta}>
                <MailIcon className="h-3.5 w-3.5" /> Email
              </a>
            </div>
          </div>

          {/* The screener's checklist, answered without scrolling. */}
          <dl
            data-reveal
            data-enter
            style={{ transitionDelay: "0.36s" }}
            className="m-0 flex min-w-0 flex-[1_1_320px] flex-col rounded-[14px] border border-line bg-card px-5 py-1.5"
          >
            {site.facts.map((f, i) => (
              <div
                key={f.label}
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
        </div>
      </div>
    </section>
  );
}
