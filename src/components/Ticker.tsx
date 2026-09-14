import { ticker } from "@/content/stack";

/** Marquee of the production stack. Pauses on hover; purely decorative. */
export function Ticker() {
  return (
    <div className="ticker-mask overflow-hidden border-b border-line bg-bg" aria-hidden>
      <div className="ticker-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex items-center gap-[38px] px-[19px] py-3.5">
            {ticker.map((item) => (
              <li
                key={item}
                className="font-mono text-[11.5px] tracking-[0.05em] whitespace-nowrap text-muted"
              >
                <span className="mr-4 align-[2px] text-[7px] text-line-2">◆</span>
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
