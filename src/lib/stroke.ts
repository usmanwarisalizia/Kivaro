import type { CSSProperties } from "react";

/**
 * Outlined display text. Returned as an inline style because the build's CSS
 * minifier strips the `-webkit-text-stroke` prefix from stylesheets, whereas
 * inline styles are injected as attributes and pass through untouched.
 */
export function outlineText(color: string, width = "2px"): CSSProperties {
  return {
    WebkitTextStroke: `${width} ${color}`,
    color: "transparent",
  } as CSSProperties;
}
