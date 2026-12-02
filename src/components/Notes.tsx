import { publishedNotes } from "@/content/notes";
import { Heading, Shell } from "./Section";
import { Reveal } from "./Reveal";

/**
 * Renders nothing until something is actually published. A list of articles
 * marked "Planned" tells a recruiter the section is unfinished; no section at
 * all tells them nothing. See the note in content/notes.ts.
 */
export function Notes() {
  if (publishedNotes.length === 0) return null;

  return (
    <section id="notes" data-tone="1" className="scroll-mt-20 border-b border-line">
      <Shell className="py-[clamp(64px,8vw,104px)]">
        <Heading
          index="07"
          eyebrow="Notes"
          title="Writing up what I had to work out the hard way."
        />

        <Reveal className="flex max-w-[760px] flex-col">
          {publishedNotes.map((n, i) => (
            <article
              key={n.title}
              className="group flex items-start gap-3.5 border-b border-line py-4 pl-1 transition-[padding-left] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] first:pt-0 hover:pl-3"
            >
              <span
                aria-hidden
                className="mt-0.5 grid h-[17px] w-[17px] shrink-0 place-content-center rounded border border-line-2 font-mono text-[9px] text-muted"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0">
                <h3 className="text-sm leading-snug font-medium text-ink-2 transition-colors duration-200 group-hover:text-ink">
                  {n.href ? (
                    <a href={n.href} target="_blank" rel="noopener noreferrer">
                      {n.title}
                    </a>
                  ) : (
                    n.title
                  )}
                </h3>
                <p className="mt-1 font-mono text-[10px] text-muted">{n.meta}</p>
              </div>

              {n.date && (
                <span className="ml-auto shrink-0 self-center font-mono text-[10px] text-muted">
                  {n.date}
                </span>
              )}
            </article>
          ))}
        </Reveal>
      </Shell>
    </section>
  );
}
