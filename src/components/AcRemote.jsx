import { playClick } from '../utils/click.js';

const FREE_MIN = 20;
const HARD_MIN = 16;
const HARD_MAX = 30;

export default function AcRemote({ ac, setAc, subscribed, openPaywall }) {
  const minTemp = subscribed ? HARD_MIN : FREE_MIN;

  const togglePower = () => {
    playClick('power');
    setAc((a) => ({ ...a, on: !a.on }));
  };
  const bump = (d) => {
    const next = ac.temp + d;
    if (next < FREE_MIN && !subscribed) {
      playClick('beep');
      openPaywall();
      return;
    }
    playClick('beep');
    setAc((a) => ({ ...a, temp: Math.min(HARD_MAX, Math.max(minTemp, a.temp + d)) }));
  };
  const onSlide = (e) => {
    const v = parseInt(e.target.value, 10);
    if (v < FREE_MIN && !subscribed) {
      openPaywall();
      return;
    }
    setAc((a) => ({ ...a, temp: v }));
  };
  const toggleSwing = () => {
    playClick('beep');
    setAc((a) => ({ ...a, swing: !a.swing }));
  };
  const toggleSilent = () => {
    if (!subscribed) {
      playClick('beep');
      openPaywall();
      return;
    }
    playClick('beep');
    setAc((a) => ({ ...a, silent: !a.silent }));
  };

  const showLockOnMinus = !subscribed && ac.temp <= FREE_MIN;

  return (
    <div className="rounded-3xl bg-gradient-to-br from-sky-900/60 to-slate-900/80 p-6 shadow-xl ring-1 ring-sky-500/20 backdrop-blur">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">Remote · AC</h2>
        <span
          className={`h-3 w-3 rounded-full ${
            ac.on ? 'bg-cyan-400 shadow-[0_0_10px_#22d3ee]' : 'bg-slate-500'
          }`}
        />
      </div>

      <div className="lcd mb-5 flex items-center justify-center px-4 py-3">
        <span className="text-4xl font-bold">{ac.on ? ac.temp : '--'}</span>
        <span className="ml-1 text-2xl">°C</span>
      </div>

      <div className="mb-5 flex items-center justify-center gap-4">
        <button
          onClick={togglePower}
          className={`flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold shadow-lg ring-4 transition active:scale-95 ${
            ac.on
              ? 'bg-cyan-500 text-white ring-cyan-200'
              : 'bg-slate-200 text-slate-500 ring-slate-100'
          }`}
          aria-label="Toggle AC power"
        >
          ⏻
        </button>
      </div>

      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3">
        <button
          disabled={!ac.on}
          onClick={() => bump(-1)}
          className={`h-10 w-10 rounded-full text-xl font-bold shadow active:scale-95 disabled:opacity-40 ${
            showLockOnMinus
              ? 'bg-gradient-to-br from-amber-300 to-amber-500 text-amber-900'
              : 'bg-white/10 text-white hover:bg-white/15'
          }`}
          title={showLockOnMinus ? 'Premium required to go below 20°C' : 'Decrease temperature'}
        >
          {showLockOnMinus ? '🔒' : '−'}
        </button>
        <input
          type="range"
          min={HARD_MIN}
          max={HARD_MAX}
          value={ac.temp}
          disabled={!ac.on}
          onChange={onSlide}
          className="w-full accent-cyan-500 disabled:opacity-40"
        />
        <button
          disabled={!ac.on}
          onClick={() => bump(1)}
          className="h-10 w-10 rounded-full bg-white/10 text-xl font-bold text-white shadow hover:bg-white/15 active:scale-95 disabled:opacity-40"
        >
          +
        </button>
      </div>
      <p className="mt-2 text-center text-xs text-slate-400">
        {subscribed ? '16°C — 30°C' : (
          <>
            <span>20°C — 30°C</span>
            <button
              onClick={() => { playClick('click'); openPaywall(); }}
              className="ml-2 text-amber-600 underline-offset-2 hover:underline"
            >
              · 🔒 unlock &lt; 20°C
            </button>
          </>
        )}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          disabled={!ac.on}
          onClick={toggleSwing}
          className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold shadow transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 ${
            ac.on && ac.swing
              ? 'bg-amber-400 text-slate-900'
              : 'bg-white/10 text-slate-200 hover:bg-white/15'
          }`}
        >
          <span className="text-lg">↕️</span>
          Swing {ac.swing ? 'ON' : 'OFF'}
        </button>

        <button
          disabled={!ac.on && subscribed}
          onClick={toggleSilent}
          className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold shadow transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 ${
            !subscribed
              ? 'bg-gradient-to-br from-amber-300 to-amber-500 text-amber-900 hover:brightness-110'
              : ac.on && ac.silent
              ? 'bg-indigo-400 text-slate-900'
              : 'bg-white/10 text-slate-200 hover:bg-white/15'
          }`}
        >
          <span className="text-lg">{ac.silent ? '🔇' : '🔊'}</span>
          Silent {!subscribed ? '🔒' : ac.silent ? 'ON' : 'OFF'}
        </button>
      </div>
    </div>
  );
}
