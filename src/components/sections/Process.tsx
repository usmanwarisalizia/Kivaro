import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const STEPS = [
  {
    n: "01",
    title: "Listen",
    desc: "We map your brand's energy, audience and the kind of motion that actually fits — before a single frame is drawn.",
  },
  {
    n: "02",
    title: "Build",
    desc: "Type, identity and motion engineered as one kinetic system. Every piece shares the same rhythm.",
  },
  {
    n: "03",
    title: "Launch",
    desc: "We ship performant, accessible work — then keep it moving with iteration and long-term care.",
  },
];

export function Process() {
  return (
    <section id="process" className="border-b-2 border-border py-20 md:py-32">
      <div className="mx-auto max-w-[95vw]">
        <SectionHeading
          index="04"
          kicker="How it goes"
          title={
            <>
              From brief <span className="text-accent">to launch</span>
            </>
          }
        />

        <div className="mt-12 grid gap-px border border-border bg-border md:mt-16 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1} className="bg-background">
              <div className="group flex h-full flex-col gap-6 p-6 transition-colors duration-300 hover:bg-muted md:p-10">
                <span className="font-display text-[5rem] font-bold leading-none tracking-tighter text-muted-foreground transition-colors duration-300 group-hover:text-accent md:text-[8rem]">
                  {s.n}
                </span>
                <h3 className="font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
                  {s.title}
                </h3>
                <p className="max-w-sm text-base leading-tight text-muted-foreground md:text-lg">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
