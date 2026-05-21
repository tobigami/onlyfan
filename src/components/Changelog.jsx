const RELEASES = [
  {
    version: 'v2.4.0',
    date: '2026-05-21',
    tag: 'feature',
    items: [
      'Added Neural Wind Engine™ (beta) — predictive breeze forecasting.',
      'Quantum Airflow now available in EU regions.',
      'Improved P99 fan latency by 14%.',
    ],
  },
  {
    version: 'v2.3.0',
    date: '2026-04-09',
    tag: 'enterprise',
    items: [
      'Multi-region cooling now GA.',
      'SOC2 Type II audit passed (only 2 fans died).',
    ],
  },
  {
    version: 'v2.2.0',
    date: '2026-02-28',
    tag: 'feature',
    items: [
      'AI Cooling now respects Do-Not-Disturb mode.',
      'Fixed overheating in Firefox 122.',
      'Cooling API: added /v1/breeze/forecast.',
    ],
  },
  {
    version: 'v2.1.0',
    date: '2026-01-12',
    tag: 'patch',
    items: [
      'Improved airflow rendering on Safari.',
      'Reduced fan latency by 22ms.',
      'Deprecated legacy breeze engine v1.x.',
    ],
  },
];

const TAG_COLOR = {
  feature: 'bg-sky-500/15 text-sky-300 ring-sky-500/30',
  patch: 'bg-slate-500/15 text-slate-300 ring-slate-500/30',
  enterprise: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
};

export default function Changelog() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
            Changelog
          </p>
          <h2 className="text-balance text-3xl font-black tracking-tight text-white md:text-5xl">
            What we <span className="gradient-text">shipped</span> recently.
          </h2>
        </div>

        <div className="relative pl-6">
          <div className="absolute left-2 top-0 h-full w-px bg-white/10" />
          {RELEASES.map((r) => (
            <article key={r.version} className="relative mb-8">
              <span className="absolute -left-[18px] top-1.5 h-3 w-3 rounded-full bg-sky-400 ring-4 ring-sky-400/20" />
              <div className="flex items-center gap-3">
                <h3 className="text-base font-bold text-white">{r.version}</h3>
                <span
                  className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest ring-1 ${TAG_COLOR[r.tag]}`}
                >
                  {r.tag}
                </span>
                <span className="text-xs text-slate-500">{r.date}</span>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
                {r.items.map((it, i) => (
                  <li key={i}>{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
