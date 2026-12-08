/**
 * Non-interactive fixed SVG fractal-noise paper grain overlay.
 * Gives the #F4F1EA linen surface a tactile letterpress texture.
 */
export function PaperTextureOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 opacity-[0.04] mix-blend-multiply"
      aria-hidden="true"
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <filter id="letterpress-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#letterpress-grain)" />
      </svg>
    </div>
  );
}
