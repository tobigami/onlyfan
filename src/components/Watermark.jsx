export default function Watermark({ show }) {
  if (!show) return null;
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-30 select-none">
      <div className="rounded-md border border-white/10 bg-black/60 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur shadow-lg">
        <span className="opacity-70">Powered by</span>{' '}
        <span className="text-cyan-300">Breeze™</span>
      </div>
    </div>
  );
}
