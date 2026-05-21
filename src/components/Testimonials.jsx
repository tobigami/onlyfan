const ITEMS = [
  {
    quote: 'Our airflow increased by 300% after migrating to OnlyFans™ Cloud. Best $9 our infra team ever spent.',
    name: 'Sarah K.',
    role: 'CTO @ Windify',
    avatar: '🟦',
  },
  {
    quote: 'Finally, enterprise-grade cooling with proper observability. Our P99 breeze latency dropped to 1.4ms.',
    name: 'Marcus T.',
    role: 'Head of Infrastructure @ FanStack',
    avatar: '🟪',
  },
  {
    quote: 'This changed how our family experiences temperature. My wife stopped sweating. My dog approves.',
    name: 'Verified User',
    role: 'Customer · Q22019',
    avatar: '🟧',
  },
  {
    quote: 'We replaced our entire HVAC team with the OnlyFans API. Down 92% on cooling OPEX.',
    name: 'Priya M.',
    role: 'VP Engineering @ AeroCorp',
    avatar: '🟩',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
            Customer Love
          </p>
          <h2 className="text-balance text-3xl font-black tracking-tight text-white md:text-5xl">
            Loved by <span className="gradient-text">14B teams</span> worldwide.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {ITEMS.map((t, i) => (
            <figure key={i} className="glass rounded-2xl p-6">
              <blockquote className="text-balance text-base text-slate-200">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-lg">
                  {t.avatar}
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-slate-400">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
