import type { ReactNode } from "react";
import Rfm from "react-fast-marquee";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

interface MarqueeProps {
  children: ReactNode;
  /** pixels per frame (fast: 60-100, slow: 30-50) */
  speed?: number;
  direction?: "left" | "right";
  className?: string;
  pauseOnHover?: boolean;
}

/**
 * GPU-accelerated infinite marquee. No gradient edges (raw edge is part of
 * the aesthetic). Falls back to a static flex row under reduced motion.
 */
export function Marquee({
  children,
  speed = 80,
  direction = "left",
  className,
  pauseOnHover = false,
}: MarqueeProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={cn("flex flex-wrap items-center gap-8", className)}>{children}</div>;
  }

  return (
    <Rfm
      speed={speed}
      direction={direction}
      gradient={false}
      pauseOnHover={pauseOnHover}
      className={className}
    >
      {children}
    </Rfm>
  );
}
