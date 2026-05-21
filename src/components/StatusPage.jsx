const SECTIONS = [
  { name: 'Cooling Network', state: 'operational' },
  { name: 'Fan Infrastructure', state: 'operational' },
  { name: 'Airflow CDN', state: 'partial', note: 'Partial Wind Outage · ap-northeast-3' },
  { name: 'Temperature APIs', state: 'operational' },
  { name: 'Oscillation Service', state: 'degraded', note: 'Breeze Degradation in Asia-Pacific' },
  { name: 'Compressor Cluster', state: 'operational' },
];

const STATE_MAP = {
  operational: { dot: 'bg-emerald-400', label: 'Operational', color: 'text-emerald-300' },
  partial: { dot: 'bg-amber-400', label: 'Partial Outage', color: 'text-amber-300' },
  degraded: { dot: 'bg-rose-400 animate-pulse', label: 'Degraded', color: 'text-rose-300' },
};

export default function StatusPage() {
  return (
    <section className="border-y border-white/5 bg-slate-950/40 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
            Breeze Status
          </p>
          <h2 className="text-balance text-3xl font-black tracking-tight text-white md:text-5xl">
            All systems <span className="gradient-text">mostly chill</span>.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-400">
            Updated every 30 seconds · Subscribe to wind incident alerts (Enterprise only).
          </p>
        </div>

        <ul className="glass rounded-2xl p-3">
          {SECTIONS.map((s, i) => {
            const meta = STATE_MAP[s.state];
            return (
              <li
                key={s.name}
                className={`flex items-center justify-between gap-3 px-3 py-3 ${
                  i !== 0 ? 'border-t border-white/5' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`h-2.5 w-2.5 rounded-full ${meta.dot}`} />
                  <div>
                    <div className="text-sm font-semibold text-white">{s.name}</div>
                    {s.note && <div className="text-xs text-slate-400">{s.note}</div>}
                  </div>
                </div>
                <span className={`text-xs font-semibold uppercase tracking-widest ${meta.color}`}>
                  {meta.label}
                </span>
              </li>
            );
          })}
        </ul>

        <p className="mt-4 text-center text-xs text-slate-500">
          Last incident: <span className="text-slate-300">2 days ago</span> · Mean Time To Cool: 4m 12s
        </p>
      </div>
    </section>
  );
}
