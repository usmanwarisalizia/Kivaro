import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "default" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 whitespace-nowrap font-bold uppercase tracking-tighter rounded-none select-none transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-foreground hover:scale-105 active:scale-95",
  outline:
    "border-2 border-border text-foreground hover:border-foreground hover:bg-foreground hover:text-background active:scale-95",
  ghost: "text-foreground hover:text-accent",
};

const sizeStyles: Record<Size, string> = {
  sm: "h-10 px-4 text-xs md:text-sm",
  default: "h-14 px-7 text-sm md:text-base",
  lg: "h-20 px-10 text-base md:text-lg md:px-12",
};

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: Variant;
  size?: Size;
  href?: string;
  children: ReactNode;
}

/** Polymorphic button: renders an anchor when `href` is supplied. */
export function Button({
  variant = "primary",
  size = "default",
  href,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = cn(base, variantStyles[variant], sizeStyles[size], className);

  if (href) {
    return (
      <a href={href} className={classes} {...(props as ComponentPropsWithoutRef<"a">)}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

/** Small directional arrow that nudges on hover. */
export function ButtonArrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block translate-x-0 transition-transform duration-300 group-hover/btn:translate-x-1",
        className,
      )}
    >
      →
    </span>
  );
}
