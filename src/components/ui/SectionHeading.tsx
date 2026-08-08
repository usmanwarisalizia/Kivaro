import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  index?: string;
  kicker: string;
  title: ReactNode;
  className?: string;
}

/** Consistent section opener: structural index row + massive headline. */
export function SectionHeading({ index, kicker, title, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="flex items-center gap-4">
        {index && (
          <span className="border border-border px-2 py-1 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            {index}
          </span>
        )}
        <span className="h-px flex-1 bg-border" />
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground md:text-sm">
          {kicker}
        </span>
      </div>
      <h2 className="max-w-[18ch] font-display text-[clamp(2.5rem,8vw,6.5rem)] font-bold uppercase leading-[0.85] tracking-tighter text-foreground">
        {title}
      </h2>
    </div>
  );
}
