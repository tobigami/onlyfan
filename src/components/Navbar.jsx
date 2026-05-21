import { playClick } from '../utils/click.js';

const LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Demo', href: '#demo' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Docs', href: '#faq' },
  { label: 'Status', href: '#faq' },
];

export default function Navbar({ subscribed, onOpenPaywall }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-slate-950/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <a href="#top" className="flex items-center gap-2 text-lg font-black tracking-tight text-white">
          <span className="inline-block" style={{ animation: 'sway 3s ease-in-out infinite' }}>🌀</span>
          <span>Only<span className="gradient-text">Fans</span></span>
          <span className="ml-1 hidden rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-medium tracking-widest text-slate-400 md:inline">
            BREEZE INFRA
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-white transition">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button className="hidden rounded-lg px-3 py-1.5 text-sm text-slate-300 hover:text-white md:inline">
            Sign in
          </button>
          <button
            onClick={() => { playClick('click'); onOpenPaywall(); }}
            className={`rounded-lg px-3 py-1.5 text-sm font-semibold shadow transition active:scale-95 ${
              subscribed
                ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/40'
                : 'bg-gradient-to-r from-sky-500 to-cyan-400 text-white hover:brightness-110'
            }`}
          >
            {subscribed ? '✅ Premium' : 'Start Cooling →'}
          </button>
        </div>
      </div>
    </header>
  );
}
