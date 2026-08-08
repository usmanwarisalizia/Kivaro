import { Logo } from "@/components/Logo";
import { outlineText } from "@/lib/stroke";

const COLS = [
  { h: "Studio", links: ["About", "Process", "Careers", "Contact"] },
  { h: "Services", links: ["Typography", "Motion", "Identity", "Web"] },
  { h: "Social", links: ["Instagram", "Behance", "Vimeo", "X / Twitter"] },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-background">
      <div className="mx-auto max-w-[95vw] pt-20 md:pt-28">
        <div className="grid gap-12 pb-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo />
            <p className="mt-6 max-w-xs text-base leading-tight text-muted-foreground">
              An independent studio making brands that refuse to stand still.
            </p>
          </div>

          {COLS.map((c) => (
            <div key={c.h} className="md:col-span-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{c.h}</h4>
              <ul className="mt-4 flex flex-col gap-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="group inline-flex items-center gap-2 text-base font-medium uppercase tracking-tight text-foreground transition-colors hover:text-accent"
                    >
                      {l}
                      <span className="opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Get in touch
            </h4>
            <a
              href="mailto:usmanwaris1999@gmail.com"
              className="mt-4 block break-all font-display text-lg font-bold uppercase tracking-tight text-foreground transition-colors hover:text-accent"
            >
              usmanwaris1999@gmail.com
            </a>
            <a
              href="tel:+923236724894"
              className="mt-3 block font-display text-lg font-bold uppercase tracking-tight text-foreground transition-colors hover:text-accent"
            >
              0323 6724894
            </a>
          </div>
        </div>

        {/* giant outlined wordmark */}
        <div className="border-t-2 border-border pt-8">
          <span
            aria-hidden="true"
            style={outlineText("#3F3F46", "3px")}
            className="block select-none text-center font-display text-[clamp(4rem,21vw,18rem)] font-bold uppercase leading-[0.8] tracking-tighter"
          >
            KIVARO
          </span>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t-2 border-border py-6 md:flex-row md:items-center">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
            © 2026 Kivaro Studio — Built in motion
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground transition-colors hover:text-accent"
          >
            Back to top
            <span className="transition-transform duration-300 group-hover:-translate-y-1">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
