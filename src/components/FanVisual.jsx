const DURATIONS = { 1: '0.55s', 2: '0.22s', 3: '0.09s' };

export default function FanVisual({ on, speed, swing, subscribed }) {
  const dur = DURATIONS[speed] ?? '1s';
  const lowFps = !subscribed;
  const fps = subscribed ? 60 : 30;

  return (
    <div className="relative">
      <div className="fan-perspective">
       <div
        className={swing && on ? 'fan-swing' : ''}
        style={{ display: 'inline-block' }}
       >
        <svg
          viewBox="0 0 200 200"
          className="h-80 w-80 drop-shadow-2xl md:h-[28rem] md:w-[28rem]"
          aria-label="Fan visual"
        >
          <circle cx="100" cy="100" r="95" fill="none" stroke="#64748b" strokeWidth="3" />
          {[80, 60, 40, 20].map((r) => (
            <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#475569" strokeWidth="1" />
          ))}
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * Math.PI) / 6;
            return (
              <line
                key={i}
                x1={100}
                y1={100}
                x2={100 + Math.cos(a) * 92}
                y2={100 + Math.sin(a) * 92}
                stroke="#475569"
                strokeWidth="0.8"
              />
            );
          })}

          <g
            className={`fan-blades${on ? ' is-on' : ''}${lowFps ? ' low-fps' : ''}`}
            style={{ ['--fan-dur']: dur }}
          >
            {[0, 120, 240].map((rot) => (
              <ellipse
                key={rot}
                cx="100"
                cy="60"
                rx="14"
                ry="38"
                fill="#0ea5e9"
                opacity="0.85"
                transform={`rotate(${rot} 100 100)`}
              />
            ))}
            <circle cx="100" cy="100" r="14" fill="#0f172a" />
            <circle cx="100" cy="100" r="5" fill="#64748b" />
          </g>
        </svg>
       </div>
      </div>
      <div
        className={`absolute inset-x-0 -bottom-2 flex items-center justify-center gap-2 text-center text-xs font-medium uppercase tracking-widest ${
          on ? 'text-sky-300' : 'text-slate-500'
        }`}
      >
        <span>{on ? `speed ${speed}${swing ? ' · swing' : ''}` : 'off'}</span>
        {on && (
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] ${
              lowFps
                ? 'border-amber-400/40 bg-amber-400/10 text-amber-300'
                : 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
            }`}
            title={lowFps ? 'Upgrade for 60 FPS smooth rendering' : 'Premium 60 FPS rendering'}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${lowFps ? 'bg-amber-400' : 'bg-emerald-400'}`} />
            {fps} FPS{lowFps && ' · Free'}
          </span>
        )}
      </div>
    </div>
  );
}
