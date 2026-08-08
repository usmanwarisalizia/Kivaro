import { Marquee } from "@/components/ui/Marquee";
import { cn } from "@/lib/cn";
import { outlineText } from "@/lib/stroke";

const WORDS = [
  "Branding",
  "Motion design",
  "Kinetic type",
  "Art direction",
  "Interactive web",
  "Sound",
  "Identity",
];

/** Fast, full-bleed keyword marquee — alternating solid + outlined words. */
export function MarqueeStrip() {
  return (
    <section aria-label="Disciplines" className="overflow-hidden border-b-2 border-border py-4 md:py-6">
      <Marquee speed={80}>
        {WORDS.map((w, i) => (
          <span key={i} className="mx-6 inline-flex items-center gap-6 md:mx-10 md:gap-10">
            <span
              style={i % 2 !== 0 ? outlineText("#FAFAFA") : undefined}
              className={cn(
                "font-display text-3xl font-bold uppercase tracking-tighter md:text-5xl",
                i % 2 === 0 && "text-foreground",
              )}
            >
              {w}
            </span>
            <span className="text-2xl text-accent md:text-4xl">✦</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
