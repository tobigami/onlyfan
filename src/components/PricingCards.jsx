import { playClick } from '../utils/click.js';

const PLANS = [
  {
    id: 'free',
    name: 'Natural Wind',
    price: '$0',
    period: '/forever',
    tagline: 'For hot solo devs.',
    cta: 'Start Sweating',
    color: 'slate',
    features: [
      { ok: true, text: '1 fan speed' },
      { ok: true, text: 'Community airflow' },
      { ok: true, text: '15 mins cooling / day' },
      { ok: true, text: 'Watermarked wind' },
      { ok: true, text: '720p airflow · 30 FPS' },
      { ok: false, text: 'Ads enabled' },
      { ok: false, text: 'Fan OFF button locked' },
      { ok: false, text: 'Oscillation locked' },
      { ok: false, text: 'Silent Mode locked' },
      { ok: false, text: 'Cold air < 20°C locked' },
    ],
  },
  {
    id: 'pro',
    name: 'Cool Breeze',
    price: '$9.99',
    period: '/month',
    tagline: 'For sweaty teams.',
    badge: 'MOST POPULAR',
    cta: 'Upgrade Cooling',
    color: 'sky',
    highlighted: true,
    features: [
      { ok: true, text: '3 fan speeds' },
      { ok: true, text: 'Oscillation™' },
      { ok: true, text: '4K airflow · 60 FPS' },
      { ok: true, text: 'Silent Mode (mute fan audio)' },
      { ok: true, text: 'No ads, no watermark' },
      { ok: true, text: 'AC cooling down to 16°C' },
      { ok: true, text: 'Faster wind rendering' },
    ],
  },
  {
    id: 'business',
    name: 'Arctic Enterprise',
    price: '$49',
    period: '/month',
    tagline: 'For chilly orgs.',
    cta: 'Scale Your Cooling',
    color: 'cyan',
    features: [
      { ok: true, text: 'AI-powered cooling' },
      { ok: true, text: 'Team workspace' },
      { ok: true, text: 'Breeze Analytics' },
      { ok: true, text: 'CSV airflow exports' },
      { ok: true, text: 'Cooling API access' },
      { ok: true, text: 'Priority wind routing' },
      { ok: true, text: 'Dedicated Fan Success Manager' },
    ],
  },
  {
    id: 'enterprise',
    name: 'Contact Sales',
    price: 'Custom',
    period: '',
    tagline: 'For multinational chill.',
    cta: 'Talk To Sales',
    color: 'emerald',
    features: [
      { ok: true, text: 'Multi-region cooling' },
      { ok: true, text: 'Dedicated airflow architect' },
      { ok: true, text: 'SOC2 compliant breeze' },
      { ok: true, text: 'Custom humidity pipelines' },
      { ok: true, text: '99.999% airflow uptime SLA' },
      { ok: true, text: 'On-premise cooling deployment' },
    ],
  },
];

const COLOR_MAP = {
  slate: 'from-slate-700/50 to-slate-800/50 ring-white/10',
  sky: 'from-sky-500/30 to-cyan-500/20 ring-sky-400/40',
  cyan: 'from-cyan-500/20 to-emerald-500/10 ring-cyan-400/30',
  emerald: 'from-emerald-500/20 to-teal-500/10 ring-emerald-400/30',
};

export default function PricingCards({ subscribed, onOpenPaywall, onClickCount }) {
  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 text-center" onClick={onClickCount}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
            Pricing
          </p>
          <h2 className="text-balance text-3xl font-black tracking-tight text-white md:text-5xl">
            Choose your <span className="gradient-text">cooling tier</span>.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-400">
            Start free. Scale your breeze. Cancel anytime. Sweat optional.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <div
              key={p.id}
              className={`relative flex flex-col rounded-2xl bg-gradient-to-b p-6 ring-1 ${COLOR_MAP[p.color]} ${
                p.highlighted ? 'lg:scale-[1.03] glow-blue' : ''
              }`}
            >
              {p.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-3 py-1 text-[10px] font-bold tracking-widest text-white shadow-lg">
                  {p.badge}
                </div>
              )}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-300">
                  {p.name}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{p.tagline}</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">{p.price}</span>
                  <span className="text-sm text-slate-400">{p.period}</span>
                </div>
              </div>

              <ul className="mt-6 flex-1 space-y-2 text-sm">
                {p.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-300">
                    <span className={f.ok ? 'text-emerald-400' : 'text-rose-400'}>
                      {f.ok ? '✓' : '✕'}
                    </span>
                    <span className={f.ok ? '' : 'text-slate-500'}>{f.text}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => { playClick('beep'); if (p.id !== 'free') onOpenPaywall(p); }}
                disabled={p.id === 'free'}
                className={`mt-6 w-full rounded-xl py-3 text-sm font-semibold shadow transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${
                  p.highlighted
                    ? 'bg-gradient-to-r from-sky-500 to-cyan-400 text-white hover:brightness-110'
                    : p.id === 'free'
                    ? 'bg-white/5 text-slate-300 ring-1 ring-white/10'
                    : 'bg-white/10 text-white ring-1 ring-white/10 hover:bg-white/15'
                }`}
              >
                {subscribed && p.id === 'pro' ? '✅ Currently active' : p.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          All plans are fake. No real transactions. Parody only — chill 😎
        </p>
      </div>
    </section>
  );
}
