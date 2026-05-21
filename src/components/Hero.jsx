import { playClick } from '../utils/click.js';

export default function Hero({ onOpenPaywall }) {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="mx-auto max-w-5xl px-4 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 backdrop-blur">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
          v2.4 — Now with <span className="text-emerald-300">Neural Wind Engine™</span>
        </div>

        <h1 className="text-balance text-4xl font-black tracking-tight text-white sm:text-5xl md:text-7xl">
          Climate infrastructure for
          <br />
          <span className="gradient-text">modern teams.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-balance text-base text-slate-400 md:text-lg">
          Deploy scalable cooling solutions in seconds. The internet's most advanced fan platform —
          built on edge-rendered breeze and SOC-2 compliant airflow.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#demo"
            onClick={() => playClick('click')}
            className="rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 text-base font-semibold text-white shadow-lg transition active:scale-95 hover:brightness-110 glow-blue"
          >
            Start Cooling
          </a>
          <button
            onClick={() => { playClick('click'); onOpenPaywall(); }}
            className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-base font-semibold text-white backdrop-blur transition active:scale-95 hover:bg-white/10"
          >
            Book a Demo →
          </button>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6 text-[11px] uppercase tracking-widest text-slate-500">
          <span>SOC2 · ISO 27001 · HIPAA-Cool</span>
          <span className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">99.999% Airflow SLA</span>
        </div>
      </div>

      {/* glow blobs */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-3xl" />
    </section>
  );
}
