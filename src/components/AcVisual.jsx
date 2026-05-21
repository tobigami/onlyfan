export default function AcVisual({ on, temp }) {
  // temp 16..30 → intensity 1..0
  const intensity = Math.max(0, Math.min(1, (30 - temp) / 14));
  const alpha = on ? 0.15 + intensity * 0.35 : 0;
  const blur = on && temp < 20 ? (20 - temp) * 0.3 : 0;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] transition-[background,backdrop-filter,opacity] duration-500"
      style={{
        background: on
          ? `linear-gradient(180deg, rgba(186,230,253,${alpha}) 0%, rgba(56,189,248,${alpha}) 100%)`
          : 'transparent',
        backdropFilter: blur ? `blur(${blur}px)` : 'none',
        WebkitBackdropFilter: blur ? `blur(${blur}px)` : 'none',
        opacity: on ? 1 : 0,
      }}
    />
  );
}
