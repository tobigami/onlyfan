import { useMemo } from 'react';

const EMOJIS = ['🍃', '📄', '🌸', '🍂', '🪶'];

function makeParticles(count) {
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    emoji: EMOJIS[i % EMOJIS.length],
    top: Math.random() * 95,
    delay: -Math.random() * 6,
    size: 14 + Math.random() * 18,
  }));
}

export default function WindParticles({ on, speed }) {
  const particles = useMemo(() => makeParticles(30), []);
  if (!on) return null;

  const visibleCount = [10, 18, 28][speed - 1] ?? 18;
  const driftDur = [9, 5.5, 2.8][speed - 1] ?? 6;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {particles.slice(0, visibleCount).map((p) => (
        <span
          key={p.id}
          className="wind-particle"
          style={{
            top: `${p.top}%`,
            fontSize: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            ['--drift-dur']: `${driftDur + (p.id % 5) * 0.4}s`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
