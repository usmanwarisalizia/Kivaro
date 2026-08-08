import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button, ButtonArrow } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const PLANS = [
  {
    name: "Spark",
    price: "$4.5k",
    blurb: "For brands making their first move.",
    featured: false,
    features: ["1 kinetic logo", "Motion guidelines", "2-week delivery", "Email support"],
    cta: "Start small",
  },
  {
    name: "Studio",
    price: "$12k",
    blurb: "The full kinetic identity system.",
    featured: true,
    features: [
      "Full identity system",
      "Motion kit + Lottie",
      "Variable typeface",
      "Interactive landing",
      "6-week delivery",
      "Shared Slack",
    ],
    cta: "Go studio",
  },
  {
    name: "Icon",
    price: "Custom",
    blurb: "For brands going loud, long-term.",
    featured: false,
    features: ["Everything in Studio", "Broadcast package", "Sound design", "Dedicated team", "Ongoing retainer"],
    cta: "Talk to us",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="border-b-2 border-border py-20 md:py-32">
      <div className="mx-auto max-w-[95vw]">
        <SectionHeading
          index="06"
          kicker="Engagements"
          title={
            <>
              Ways to <span className="text-accent">work together</span>
            </>
          }
        />

        <div className="mt-12 grid gap-px bg-border md:mt-16 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal
              key={p.name}
              delay={i * 0.1}
              className={cn(
                "bg-background h-full transition-colors duration-300",
                !p.featured && "group hover:bg-accent",
              )}
            >
              <div className="relative flex h-full flex-col gap-8 p-8 md:p-10">
                {p.featured && (
                  <span className="absolute right-0 top-0 bg-accent px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-black">
                    Most popular
                  </span>
                )}

                <div>
                  <h3
                    className={cn(
                      "font-display text-3xl font-bold uppercase tracking-tight md:text-4xl",
                      p.featured && "text-accent",
                    )}
                  >
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground group-hover:text-black/70">{p.blurb}</p>
                </div>

                <div className="font-display text-[clamp(3rem,7vw,5rem)] font-bold leading-none tracking-tighter">
                  {p.price}
                </div>

                <ul className="flex flex-col gap-3">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-base text-muted-foreground group-hover:text-black/80"
                    >
                      <span className="text-accent group-hover:text-black">✦</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4">
                  <Button
                    href="#contact"
                    variant={p.featured ? "primary" : "outline"}
                    className="w-full"
                  >
                    {p.cta} <ButtonArrow />
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
