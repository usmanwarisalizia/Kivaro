import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Button, ButtonArrow } from "@/components/ui/Button";
import { outlineText } from "@/lib/stroke";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const motionStyle = reduce ? undefined : { scale, y, opacity };

  return (
    <section id="top" ref={ref} className="relative overflow-hidden border-b-2 border-border">
      {/* giant outlined backdrop letter */}
      <span
        aria-hidden="true"
        style={outlineText("#3F3F46", "3px")}
        className="pointer-events-none absolute -right-[6vw] top-[10vh] select-none font-display text-[36vw] font-bold uppercase leading-none tracking-tighter opacity-60"
      >
        K
      </span>

      <div className="relative mx-auto max-w-[95vw] px-1 pb-12 pt-10 md:pb-20 md:pt-16">
        {/* kicker */}
        <div className="mb-8 flex flex-wrap items-center gap-4 md:mb-12">
          <span className="inline-flex items-center gap-2 border border-border px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            <span className="h-2 w-2 bg-accent animate-blink" />
            Brands in motion
          </span>
          <span className="hidden text-xs font-bold uppercase tracking-widest text-muted-foreground sm:inline">
            Est. 2019 — Worldwide
          </span>
        </div>

        {/* headline (parallax) */}
        <motion.h1
          style={motionStyle}
          className="font-display font-bold uppercase leading-[0.8] tracking-tighter text-[clamp(3.2rem,13vw,15rem)]"
        >
          <span className="block">We turn</span>
          <span className="block">brands into</span>
          <span className="block">
            <span className="text-accent">Motion</span>
            <span className="text-accent">.</span>
          </span>
        </motion.h1>

        {/* sub + ctas */}
        <div className="mt-8 flex flex-col gap-8 md:mt-12 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-xl text-lg leading-tight text-muted-foreground md:text-xl lg:text-2xl">
            KIVARO is an independent studio engineering{" "}
            <span className="text-foreground">kinetic identities</span>, motion systems and interactive
            websites for brands that refuse to stand still.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Button href="#contact" size="lg">
              Start a project <ButtonArrow />
            </Button>
            <Button href="#work" variant="outline" size="lg">
              See the work
            </Button>
          </div>
        </div>

        {/* meta strip */}
        <div className="mt-12 grid grid-cols-2 border-t-2 border-border md:mt-20 md:grid-cols-4">
          {[
            ["11", "Years in motion"],
            ["240+", "Projects shipped"],
            ["38", "Awards & honors"],
            ["6", "Countries"],
          ].map(([n, l]) => (
            <div key={l} className="py-5 pr-4 [&:not(:last-child)]:border-r-2 md:py-7">
              <div className="font-display text-3xl font-bold tracking-tighter md:text-5xl">{n}</div>
              <div className="mt-1 text-xs font-bold uppercase tracking-widest text-muted-foreground md:text-sm">
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* rotating scroll badge */}
      <div className="pointer-events-none absolute right-4 top-24 hidden md:block lg:right-[2vw]">
        <div className="relative grid h-24 w-24 place-items-center lg:h-32 lg:w-32">
          <svg
            viewBox="0 0 200 200"
            className="absolute inset-0 h-full w-full animate-spin [animation-duration:18s]"
            aria-hidden="true"
          >
            <defs>
              <path id="kivaro-badge" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
            </defs>
            <text
              className="fill-foreground font-display text-[15px] font-bold uppercase"
              style={{ letterSpacing: "0.22em" }}
            >
              <textPath href="#kivaro-badge" startOffset="0">
                Scroll • Down • To Explore •{" "}
              </textPath>
            </text>
          </svg>
          <span className="text-2xl text-accent">↓</span>
        </div>
      </div>
    </section>
  );
}
