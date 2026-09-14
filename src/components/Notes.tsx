import { notes } from "@/content/notes";
import { languages } from "@/content/site";
import { Heading, Shell } from "./Section";
import { Reveal } from "./Reveal";

export function Notes() {
  return (
    <section id="notes" className="scroll-mt-21 border-b border-line py-[clamp(60px,9vw,110px)]">
      <Shell className="grid grid-cols-1 items-start gap-[clamp(34px,5vw,64px)] lg:grid-cols-2">
        <div>
          <Heading title="Notes" sub="Writing up what I had to work out the hard way." />

          <Reveal className="flex flex-col">
            {notes.map((n, i) => (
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

                <span className="ml-auto shrink-0 self-center rounded border border-accent/30 px-1.5 py-px font-mono text-[9px] tracking-[0.08em] text-accent uppercase">
                  {n.status}
                </span>
              </article>
            ))}
          </Reveal>
        </div>

        <div>
          <Heading title="Languages" sub="Three, all used in working life." />
          <Reveal>
            {languages.map((l) => (
              <div
                key={l.name}
                className="flex items-baseline justify-between gap-3.5 border-t border-line py-2.5 first:border-t-0 first:pt-0"
              >
                <span className="text-sm font-medium">{l.name}</span>
                <span className="text-right font-mono text-[10.5px] text-muted">{l.level}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}
