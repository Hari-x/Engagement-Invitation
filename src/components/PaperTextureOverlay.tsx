/**
 * Lightweight, GPU-cached 128x128 noise tile overlay (desktop only).
 * Hidden on mobile (< 768px) to avoid full-screen fixed overlay compositing during touch scroll.
 */
export function PaperTextureOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 hidden md:block opacity-[0.035]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 128 128' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='128' height='128' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        backgroundSize: "128px 128px",
      }}
      aria-hidden="true"
    />
  );
}
