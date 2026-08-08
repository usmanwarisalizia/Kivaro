/**
 * SVG feTurbulence noise overlay.
 * Fixed, full-viewport, pointer-events-none — adds a subtle print/poster
 * grain without affecting readability.
 */
export function Noise() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] h-full w-full opacity-[0.04] mix-blend-overlay"
    >
      <title>Texture overlay</title>
      <filter id="kivaro-noise">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.8"
          numOctaves="4"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#kivaro-noise)" />
    </svg>
  );
}
