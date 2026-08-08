import { SectionHeading } from "@/components/ui/SectionHeading";

const SERVICES = [
  {
    n: "01",
    title: "Kinetic typography",
    desc: "Display systems that move. Fluid typefaces, variable-font identities and scroll-driven headlines that turn words into architecture.",
    tags: ["Variable typeface", "Type system", "Motion guidelines"],
  },
  {
    n: "02",
    title: "Motion systems",
    desc: "Logo choreography, transition libraries and broadcast packages that keep a brand in rhythm across every surface.",
    tags: ["Motion kit", "Lottie set", "Sound design"],
  },
  {
    n: "03",
    title: "Brand identity",
    desc: "Names, marks and verbal identities built loud enough to survive a still frame — then engineered to break out of it.",
    tags: ["Naming", "Logo", "Guidelines"],
  },
  {
    n: "04",
    title: "Interactive web",
    desc: "Sites where the interface is the message: kinetic, performant and accessible, shipped fast and maintained with you.",
    tags: ["Design", "Build", "CMS"],
  },
];

/**
 * Sticky-stacking service cards. Cards are direct siblings so that each later
 * card slides over the previous one as the user scrolls.
 */
export function Services() {
  return (
    <section id="services" className="border-b-2 border-border py-20 md:py-28">
      <div className="mx-auto max-w-[95vw]">
        <SectionHeading
          index="01"
          kicker="What we do"
          title={
            <>
              Capabilities <span className="text-accent">in motion</span>
            </>
          }
        />

        <div className="mt-10 md:mt-14">
          {SERVICES.map((s) => (
            <article
              key={s.n}
              className="group sticky top-20 mb-4 block min-h-[56vh] overflow-hidden border-2 border-border bg-background p-6 transition-colors duration-300 hover:border-accent md:top-24 md:min-h-[60vh] md:p-12"
            >
              {/* faint giant number */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-0 select-none font-display text-[9rem] font-bold leading-none tracking-tighter text-muted/50 transition-colors duration-300 group-hover:text-accent/15 md:text-[16rem]"
              >
                {s.n}
              </span>

              <div className="relative grid h-full content-between gap-8 md:grid-cols-12 md:items-end">
                <div className="md:col-span-7">
                  <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Service {s.n}
                  </span>
                  <h3 className="mt-3 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-bold uppercase leading-[0.85] tracking-tighter transition-colors duration-300 group-hover:text-accent">
                    {s.title}
                  </h3>
                </div>
                <div className="md:col-span-5">
                  <p className="max-w-md text-base leading-tight text-muted-foreground md:text-lg">
                    {s.desc}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="border border-border px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground transition-colors duration-300 group-hover:border-accent group-hover:text-accent"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
