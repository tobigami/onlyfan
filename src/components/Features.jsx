const FEATURES = [
  {
    icon: '🧠',
    title: 'AI Cooling Engine',
    desc: 'Machine-learning powered airflow optimization. Our Neural Wind Engine™ predicts your sweat patterns 0.3s in advance.',
    tags: ['GPT-powered Breeze', 'Predictive Cooling'],
  },
  {
    icon: '🔄',
    title: 'Real-time Oscillation',
    desc: 'Enterprise-grade rotational infrastructure. 60° sweep angle with sub-millisecond latency, backed by 4-nines SLA.',
    tags: ['<2ms wind latency', 'Auto-failover'],
  },
  {
    icon: '🌍',
    title: 'Global Cooling CDN',
    desc: 'Low-latency wind delivery worldwide. 47 edge locations across 6 continents, 1 in Antarctica.',
    tags: ['Edge-rendered', '99.999% uptime'],
  },
  {
    icon: '📊',
    title: 'Breeze Analytics',
    desc: 'Track airflow KPIs in real-time. Cohort analysis on RPM retention, custom dashboards, BI integrations.',
    tags: ['Cooling ARR', 'Wind Funnels'],
  },
  {
    icon: '🔐',
    title: 'SOC2 Compliant Breeze',
    desc: 'Bank-grade encryption on every gust. Audit logs, RBAC, SAML SSO, and zero-knowledge wind storage.',
    tags: ['SOC2', 'ISO 27001'],
  },
  {
    icon: '⚛️',
    title: 'Quantum Airflow (beta)',
    desc: 'Schrödinger-grade thermodynamics. Your room is simultaneously hot and cold until you observe it.',
    tags: ['Beta', 'Coming Q3'],
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
            Platform
          </p>
          <h2 className="text-balance text-3xl font-black tracking-tight text-white md:text-5xl">
            Everything you need to <span className="gradient-text">cool at scale</span>.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-400">
            One unified platform replacing your fan, AC, window, and emotional regulation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="glass group relative overflow-hidden rounded-2xl p-6 transition hover:-translate-y-0.5 hover:bg-white/[0.08]"
            >
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/20 to-cyan-400/10 text-xl ring-1 ring-white/10">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold text-white">{f.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">{f.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {f.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {/* hover gradient */}
              <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-sky-500/0 to-cyan-400/0 opacity-0 transition group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
