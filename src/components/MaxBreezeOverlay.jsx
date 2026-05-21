export default function MaxBreezeOverlay({ show }) {
  if (!show) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 via-cyan-400/20 to-emerald-400/20 backdrop-blur-sm" />
      <div className="relative text-center">
        <div className="text-xs font-bold uppercase tracking-[0.4em] text-emerald-300">
          Easter Egg Unlocked
        </div>
        <div className="mt-2 text-5xl font-black tracking-tight text-white drop-shadow-[0_0_40px_rgba(56,189,248,0.8)] md:text-7xl">
          MAXIMUM <span className="gradient-text">BREEZE</span> MODE
        </div>
        <div className="mt-3 text-sm text-slate-200">
          All Premium features auto-unlocked. Stay chill 🌀
        </div>
      </div>
    </div>
  );
}
