import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import pulseImg from "@/assets/work/pulse.jpg";
import novaImg from "@/assets/work/nova.jpg";
import strataImg from "@/assets/work/strata.jpg";
import riotImg from "@/assets/work/riot.jpg";
import echoImg from "@/assets/work/echo.jpg";
import prismImg from "@/assets/work/prism.jpg";

const PROJECTS = [
  { n: "01", title: "Pulse", client: "Music festival", year: "2024", cat: "Branding · Motion", img: pulseImg },
  { n: "02", title: "Nova", client: "Fintech launch", year: "2024", cat: "Web · Motion", img: novaImg },
  { n: "03", title: "Strata", client: "Architecture studio", year: "2023", cat: "Identity · Web", img: strataImg },
  { n: "04", title: "Riot", client: "Energy drink", year: "2023", cat: "Packaging · Branding", img: riotImg },
  { n: "05", title: "Echo", client: "Podcast network", year: "2022", cat: "Motion · Sound", img: echoImg },
  { n: "06", title: "Prism", client: "Art fair", year: "2022", cat: "Identity · Print", img: prismImg },
];

/** Work grid — interactive images with hard color inversion on hover. */
export function Work() {
  return (
    <section id="work" className="border-b-2 border-border py-20 md:py-32">
      <div className="mx-auto max-w-[95vw]">
        <SectionHeading
          index="02"
          kicker="Selected work"
          title={
            <>
              Recent <span className="text-accent">moves</span>
            </>
          }
        />

        <div className="mt-12 grid gap-px bg-border md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.n} delay={(i % 3) * 0.08}>
              <article className="group relative block h-full bg-background p-5 transition-colors duration-300 hover:bg-accent md:p-7">
                {/* media */}
                <div className="relative mb-6 aspect-[4/5] overflow-hidden border-2 border-border bg-muted transition-colors duration-300 group-hover:border-black">
                  <img
                    src={p.img}
                    alt={`${p.title} — ${p.client}`}
                    loading="lazy"
                    draggable={false}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* accent wash on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-accent/0 transition-colors duration-300 group-hover:bg-accent/25"
                  />
                  {/* category chip */}
                  <span className="absolute left-3 top-3 z-10 border border-border bg-background/90 px-2 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-foreground backdrop-blur-sm transition-colors duration-300 group-hover:border-black group-hover:bg-black group-hover:text-accent">
                    {p.cat}
                  </span>
                  {/* corner arrow */}
                  <span className="absolute right-3 top-3 z-10 text-xl text-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-black">
                    ↗
                  </span>
                </div>

                {/* meta */}
                <div className="flex items-end justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight transition-colors duration-300 group-hover:text-black md:text-3xl">
                    {p.title}
                  </h3>
                  <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground transition-colors duration-300 group-hover:text-black/70">
                    {p.year}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-3">
                  <span className="font-display text-sm font-bold tabular-nums text-muted-foreground transition-colors duration-300 group-hover:text-black">
                    {p.n}
                  </span>
                  <span className="text-sm text-muted-foreground transition-colors duration-300 group-hover:text-black/70">
                    {p.client}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
