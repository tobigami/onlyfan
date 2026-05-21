const STATS = [
  { label: 'Monthly Active Breezes', value: '14.2B', delta: '+312%', positive: true },
  { label: 'Wind Retention', value: '98.7%', delta: '+0.4 pp', positive: true },
  { label: 'Cooling ARR', value: '$4.2M', delta: '+89%', positive: true },
  { label: 'P99 Fan Latency', value: '1.4ms', delta: '−0.2ms', positive: true },
];

const sparkline = (peaks) =>
  peaks.map((y, i) => `${i * 20},${60 - y}`).join(' ');

const CHARTS = [
  { title: 'Cooling ARR', data: [12, 18, 22, 30, 28, 38, 45, 52], color: '#38bdf8' },
  { title: 'Fan RPM', data: [20, 25, 22, 30, 36, 40, 38, 50], color: '#22d3ee' },
  { title: 'Enterprise Chill Growth', data: [8, 12, 14, 24, 26, 34, 42, 48], color: '#34d399' },
];

export default function Dashboard() {
  return (
    <section className="border-y border-white/5 bg-slate-950/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
            Breeze Analytics
          </p>
          <h2 className="text-balance text-3xl font-black tracking-tight text-white md:text-5xl">
            Real-time <span className="gradient-text">airflow telemetry</span>.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-400">
            The mock dashboard every Series-B startup has.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="glass rounded-2xl p-4">
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                {s.label}
              </div>
              <div className="mt-1 text-2xl font-black text-white">{s.value}</div>
              <div className={`mt-1 text-xs font-semibold ${s.positive ? 'text-emerald-400' : 'text-rose-400'}`}>
                {s.delta} <span className="text-slate-500">vs last week</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {CHARTS.map((c) => (
            <div key={c.title} className="glass rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <div className="text-sm font-bold text-white">{c.title}</div>
                <span className="text-[10px] uppercase tracking-widest text-emerald-300">↑ trend</span>
              </div>
              <svg viewBox="0 0 160 60" className="mt-3 h-24 w-full">
                <defs>
                  <linearGradient id={`grad-${c.title}`} x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor={c.color} stopOpacity="0.6" />
                    <stop offset="1" stopColor={c.color} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polyline
                  fill={`url(#grad-${c.title})`}
                  stroke={c.color}
                  strokeWidth="2"
                  points={`${sparkline(c.data)} 140,60 0,60`}
                />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
