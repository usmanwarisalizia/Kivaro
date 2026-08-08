import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

const FAQS = [
  {
    q: "What does 'kinetic typography' actually mean?",
    a: "It's type engineered to move — variable fonts, scroll-driven headlines, animated wordmarks and motion guidelines that keep a brand feeling alive across every surface, not just static pages.",
  },
  {
    q: "Do you work outside tech and music?",
    a: "Yes. Culture, finance, architecture, FMCG — anywhere a brand wants to feel energetic rather than inert. The system scales; the energy stays.",
  },
  {
    q: "How long does a typical project take?",
    a: "A Spark engagement ships in about two weeks. A full Studio system runs roughly six weeks. Icon retainers are ongoing and scoped together.",
  },
  {
    q: "Can you build the website, not just design it?",
    a: "Absolutely. We design and engineer interactive, performant, accessible sites end-to-end — the motion is part of the build, never bolted on.",
  },
  {
    q: "How do you handle motion and accessibility?",
    a: "Every animation respects prefers-reduced-motion, meets contrast targets, and keeps keyboard and screen-reader users fully functional. Style never comes at the cost of access.",
  },
  {
    q: "What's your pricing model?",
    a: "Fixed-scope project pricing for Spark and Studio, and monthly retainers for Icon. You'll see the full scope and cost before we start.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b-2 border-border py-20 md:py-32">
      <div className="mx-auto max-w-[95vw]">
        <SectionHeading
          index="07"
          kicker="Questions"
          title={
            <>
              Frequently <span className="text-accent">asked</span>
            </>
          }
        />

        <div className="mt-12 border-t-2 border-border md:mt-16">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b-2 border-border">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-8"
                >
                  <span className="flex items-baseline gap-4 md:gap-6">
                    <span className="font-display text-sm font-bold text-muted-foreground md:text-base">
                      0{i + 1}
                    </span>
                    <span className="font-display text-2xl font-bold uppercase tracking-tight transition-colors duration-300 group-hover:text-accent md:text-4xl">
                      {f.q}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "grid h-9 w-9 shrink-0 place-items-center border-2 text-xl transition-all duration-300 md:h-11 md:w-11",
                      isOpen
                        ? "rotate-45 border-accent bg-accent text-black"
                        : "border-border text-foreground group-hover:border-accent",
                    )}
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-8 pl-0 text-base leading-relaxed text-muted-foreground md:pb-10 md:pl-10 md:text-lg">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
