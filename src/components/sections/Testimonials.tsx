import { Marquee } from "@/components/ui/Marquee";
import { SectionHeading } from "@/components/ui/SectionHeading";

const QUOTES = [
  { q: "KIVARO turned our launch into an event. Type that literally wouldn't sit still.", a: "Mara Velez", r: "CMO, Nova" },
  { q: "The most kinetic identity we've ever shipped. It actually moves people.", a: "Theo Park", r: "Founder, Pulse" },
  { q: "Fast, loud, precise. Our site finally feels alive.", a: "Iris Nadeem", r: "Head of Brand, Strata" },
  { q: "They think in motion. Our brand finally has rhythm.", a: "Jonas Reyes", r: "CEO, Riot" },
];

/** Slower marquee of wide quote cards. */
export function Testimonials() {
  return (
    <section className="overflow-hidden border-b-2 border-border py-20 md:py-28">
      <div className="mx-auto max-w-[95vw]">
        <SectionHeading
          index="05"
          kicker="Kind words"
          title={
            <>
              Clients <span className="text-accent">in motion</span>
            </>
          }
        />
      </div>

      <div className="mt-12 md:mt-16">
        <Marquee speed={38}>
          {QUOTES.map((t, i) => (
            <figure
              key={i}
              className="mx-4 flex w-[88vw] shrink-0 flex-col justify-between gap-8 border-2 border-border bg-background p-8 md:mx-6 md:w-[34rem] md:p-10"
            >
              <span className="font-display text-6xl leading-none text-accent">&ldquo;</span>
              <blockquote className="font-display text-2xl font-medium uppercase leading-tight tracking-tight text-foreground md:text-3xl">
                {t.q}
              </blockquote>
              <figcaption className="flex items-center justify-between border-t border-border pt-4">
                <span className="font-display text-lg font-bold uppercase tracking-tight">{t.a}</span>
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  {t.r}
                </span>
              </figcaption>
            </figure>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
