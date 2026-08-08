import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";

const STATS = [
  { n: "240+", l: "Projects shipped" },
  { n: "38", l: "Awards & honors" },
  { n: "6", l: "Countries" },
  { n: "11", l: "Years in motion" },
];

export function Stats() {
  return (
    <section className="relative overflow-hidden border-b-2 border-border">
      {/* massive background number for depth */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-2 -top-8 select-none font-display text-[42vw] font-bold leading-none tracking-tighter text-muted/40 md:-top-16"
      >
        02
      </span>

      <div className="relative mx-auto max-w-[95vw] py-20 md:py-28">
        <Reveal>
          <p className="max-w-3xl text-2xl leading-tight text-muted-foreground md:text-4xl">
            Numbers that move with us.{" "}
            <span className="text-foreground">A decade building loud, kinetic systems</span> for brands
            across culture, tech and music.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-px border border-border bg-border md:mt-16 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08} className="bg-background">
              <div className="flex h-full flex-col justify-between gap-6 p-6 transition-colors duration-300 hover:bg-muted md:p-8">
                <span className="font-display text-[3.5rem] font-bold leading-none tracking-tighter md:text-[6rem]">
                  {s.n}
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground md:text-sm">
                  {s.l}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* fast stats marquee */}
      <div className="border-t-2 border-border py-4 md:py-6">
        <Marquee speed={85}>
          {STATS.concat(STATS).map((s, i) => (
            <span key={i} className="mx-6 inline-flex items-center gap-6 md:mx-10">
              <span className="font-display text-4xl font-bold tracking-tighter text-foreground md:text-6xl">
                {s.n}
              </span>
              <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground md:text-base">
                {s.l}
              </span>
              <span className="text-2xl text-accent md:text-4xl">/</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
