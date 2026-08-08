import { useState } from "react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-border bg-background/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-[95vw] items-center justify-between gap-4 md:h-20">
        <Logo />

        {/* desktop nav */}
        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative text-sm font-medium uppercase tracking-tight text-muted-foreground transition-colors duration-300 hover:text-foreground"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 lg:flex">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            <span className="h-2 w-2 bg-accent animate-blink" />
            Booking Q3
          </span>
          <Button href="#contact" size="sm">
            Start a project
          </Button>
        </div>

        {/* mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="grid h-10 w-10 place-items-center border-2 border-border text-foreground transition-colors hover:border-accent hover:text-accent lg:hidden"
        >
          <span className="relative block h-3 w-5">
            <span
              className={cn(
                "absolute left-0 top-0 h-0.5 w-5 bg-current transition-all duration-300",
                open && "top-1.5 rotate-45",
              )}
            />
            <span
              className={cn(
                "absolute bottom-0 left-0 h-0.5 w-5 bg-current transition-all duration-300",
                open && "bottom-1 -rotate-45",
              )}
            />
          </span>
        </button>
      </nav>

      {/* mobile panel */}
      {open && (
        <div className="border-t-2 border-border bg-background lg:hidden">
          <ul className="mx-auto flex max-w-[95vw] flex-col">
            {LINKS.map((l) => (
              <li key={l.href} className="border-b border-border">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-display text-3xl font-bold uppercase tracking-tight text-foreground transition-colors hover:text-accent"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="py-4">
              <Button href="#contact" onClick={() => setOpen(false)} className="w-full">
                Start a project
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
