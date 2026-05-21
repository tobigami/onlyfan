const LOGOS = [
  { name: 'Windify', glyph: '◇' },
  { name: 'AeroCorp', glyph: '⌬' },
  { name: 'Breeze Labs', glyph: '❄' },
  { name: 'CoolOps', glyph: '◉' },
  { name: 'AirStack', glyph: '⧉' },
  { name: 'Chillr.io', glyph: '☁' },
];

export default function TrustedBy() {
  return (
    <section className="border-y border-white/5 bg-slate-950/40 py-10">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
          Trusted by 14B breeze-powered teams worldwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-slate-400">
          {LOGOS.map((l) => (
            <div key={l.name} className="flex items-center gap-2 opacity-70 transition hover:opacity-100">
              <span className="text-2xl text-sky-300/80">{l.glyph}</span>
              <span className="text-base font-bold tracking-tight text-slate-300">{l.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
