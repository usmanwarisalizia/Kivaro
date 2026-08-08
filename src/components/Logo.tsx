import { cn } from "@/lib/cn";

const WORD = "KIVARO";

/**
 * Interactive KIVARO logo.
 * - Mark: a bordered "K" tile with a continuously sweeping accent bar.
 * - Wordmark: each letter slot-reveals to acid yellow on hover.
 */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      aria-label="KIVARO — back to top"
      className={cn("group relative inline-flex items-center gap-2.5 md:gap-3", className)}
    >
      {/* Mark */}
      <span className="relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden border-2 border-foreground transition-colors duration-300 group-hover:border-accent md:h-10 md:w-10">
        <span className="font-display text-[1.5rem] font-bold leading-none text-foreground transition-colors duration-300 group-hover:text-accent md:text-[1.65rem]">
          K
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/4 skew-x-[-18deg] bg-foreground/25 animate-sweep group-hover:bg-accent/50"
        />
      </span>

      {/* Wordmark */}
      <span className="inline-flex items-center font-display text-xl font-bold uppercase leading-none tracking-tight md:text-2xl">
        {WORD.split("").map((ch, i) => (
          <span key={i} className="relative inline-flex h-[0.8em] overflow-hidden">
            <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1/2">
              <span className="flex h-[0.8em] items-center leading-none text-foreground">{ch}</span>
              <span className="flex h-[0.8em] items-center leading-none text-accent">{ch}</span>
            </span>
          </span>
        ))}
      </span>
    </a>
  );
}
