import { site } from "@/content/site";
import { Greeting } from "./Greeting";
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

const maskLine = "block overflow-hidden pb-[0.06em] [clip-path:inset(-6%_-30%_0_-2%)]";

const secondaryCta =
  "group inline-flex items-center gap-2 rounded-full border border-line-2 px-[18px] py-3.5 text-sm font-medium text-ink-2 transition-[transform,border-color,color] duration-200 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-0.5 hover:border-btn-border-hover hover:text-ink";

export function Hero() {
  return (
    <header className="relative overflow-hidden border-b border-line bg-bg-2">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="orb" />
        <div className="rules" />
        <div className="grain" />
      </div>

      <div className="relative z-10 flex min-h-[clamp(560px,82vh,880px)] items-center pt-[clamp(120px,16vh,168px)] pb-[clamp(56px,9vh,92px)]">
        <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-8 px-[var(--pad)] md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.78fr)] md:gap-[clamp(28px,6vw,80px)]">
          <div>
            <Greeting />

            <h1 className="text-[clamp(38px,6.2vw,80px)] leading-[0.98] font-semibold tracking-[-0.04em]">
              <span className={maskLine}>
                <span data-rise data-enter className="block font-bold" style={{ transitionDelay: "0.05s" }}>
                  {site.first}
                </span>
              </span>
              <span className={maskLine}>
                <span
                  data-rise
                  data-enter
                  className="block font-normal text-name-2"
                  style={{ transitionDelay: "0.14s" }}
                >
                  {site.last}
                </span>
              </span>
            </h1>

            {/* Role stated plainly, directly under the name — the first fact a
                recruiter needs and the one the old hero made them hunt for. */}
            <p
              data-reveal
              data-enter
              style={{ transitionDelay: "0.2s" }}
              className="mt-5 text-[clamp(16px,1.9vw,19px)] font-medium tracking-[-0.02em] text-ink"
            >
              {site.role}
              <span className="text-muted"> · </span>
              <span className="text-ink-2">React, React Native, TypeScript</span>
            </p>

            <p
              data-reveal
              data-enter
              style={{ transitionDelay: "0.26s" }}
              className="mt-4 mb-7 inline-flex items-center gap-2.5 text-[13px] text-ink-2"
            >
              <span className="relative h-[7px] w-[7px] shrink-0 rounded-full bg-live">
                <span className="led-ring absolute -inset-1 rounded-full border border-live opacity-45" />
              </span>
              {site.availability} · {site.timezone}
            </p>

            {/* Recruiter-first order: the CV, then the code, then the profile,
                then a way to reach him. */}
            <div
              data-reveal
              data-enter
              style={{ transitionDelay: "0.34s" }}
              className="flex flex-wrap gap-2.5"
            >
              <a
                href={site.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-solid px-[22px] py-3.5 text-sm font-medium text-on-solid transition-[transform,background-color] duration-200 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-0.5 hover:bg-solid-hover"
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

          <div
            data-reveal
            data-enter
            style={{ transitionDelay: "0.42s" }}
            className="max-w-[46ch] text-[14.5px] text-ink-2"
          >
            {site.intro.map((p, i) => (
              <p key={i} className="mb-4 last:mb-0">
                <Emphasised text={p} />
              </p>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
