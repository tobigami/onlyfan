import { playClick } from '../utils/click.js';

export default function FanRemote({ fan, setFan, subscribed, openPaywall }) {
  const togglePower = () => {
    // parody: free user bật được nhưng không tắt được
    if (fan.on && !subscribed) {
      playClick('beep');
      openPaywall();
      return;
    }
    playClick('power');
    setFan((f) => ({ ...f, on: !f.on }));
  };

  const setSpeed = (s) => {
    if (s === 3 && !subscribed) {
      playClick('beep');
      openPaywall();
      return;
    }
    playClick('click');
    setFan((f) => ({ ...f, on: true, speed: s }));
  };

  const toggleSwing = () => {
    if (!subscribed) {
      playClick('beep');
      openPaywall();
      return;
    }
    playClick('beep');
    setFan((f) => ({ ...f, swing: !f.swing }));
  };

  const toggleSilent = () => {
    if (!subscribed) {
      playClick('beep');
      openPaywall();
      return;
    }
    playClick('beep');
    setFan((f) => ({ ...f, silent: !f.silent }));
  };

  const offLocked = fan.on && !subscribed;

  return (
    <div className="rounded-3xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-6 shadow-xl ring-1 ring-white/10 backdrop-blur">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">Remote · Fan</h2>
        <span
          className={`h-3 w-3 rounded-full ${
            fan.on ? 'bg-emerald-400 shadow-[0_0_10px_#34d399]' : 'bg-slate-500'
          }`}
        />
      </div>

      <div className="flex flex-col items-center">
        <button
          onClick={togglePower}
          className={`relative flex h-20 w-20 items-center justify-center rounded-full text-3xl font-bold shadow-lg ring-4 transition active:scale-95 ${
            fan.on
              ? offLocked
                ? 'bg-amber-500 text-white ring-amber-300/40'
                : 'bg-emerald-500 text-white ring-emerald-300/40'
              : 'bg-slate-700 text-slate-300 ring-slate-600/40'
          }`}
          aria-label="Toggle fan power"
          title={offLocked ? 'Premium required to turn off' : 'Toggle fan power'}
        >
          ⏻
          {offLocked && (
            <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-amber-400 text-xs ring-2 ring-slate-900">
              🔒
            </span>
          )}
        </button>
        {offLocked && (
          <p className="mt-2 text-center text-[10px] font-medium uppercase tracking-widest text-amber-400">
            Upgrade to unlock fan shutdown
          </p>
        )}
      </div>

      <div className="mt-6">
        <p className="mb-2 text-center text-xs uppercase tracking-widest text-slate-400">
          Speed
        </p>
        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3].map((s) => {
            const locked = s === 3 && !subscribed;
            const active = fan.on && fan.speed === s;
            return (
              <button
                key={s}
                disabled={!fan.on && !locked}
                onClick={() => setSpeed(s)}
                className={`relative rounded-xl py-3 text-lg font-bold shadow transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 ${
                  locked
                    ? 'bg-gradient-to-br from-amber-300 to-amber-500 text-amber-900 hover:brightness-110'
                    : active
                    ? 'bg-sky-500 text-white'
                    : 'bg-white/10 text-slate-200 hover:bg-white/15'
                }`}
              >
                {locked ? (
                  <span className="flex items-center justify-center gap-1">
                    {s}<span className="text-xs">🔒</span>
                  </span>
                ) : (
                  s
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          disabled={!fan.on && subscribed}
          onClick={toggleSwing}
          className={`relative flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold shadow transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 ${
            !subscribed
              ? 'bg-gradient-to-br from-amber-300 to-amber-500 text-amber-900 hover:brightness-110'
              : fan.on && fan.swing
              ? 'bg-amber-400 text-slate-900'
              : 'bg-white/10 text-slate-200 hover:bg-white/15'
          }`}
        >
          <span className="text-lg">↔️</span>
          Swing {!subscribed ? '🔒' : fan.swing ? 'ON' : 'OFF'}
        </button>

        <button
          disabled={!fan.on && subscribed}
          onClick={toggleSilent}
          className={`relative flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold shadow transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 ${
            !subscribed
              ? 'bg-gradient-to-br from-amber-300 to-amber-500 text-amber-900 hover:brightness-110'
              : fan.on && fan.silent
              ? 'bg-indigo-400 text-slate-900'
              : 'bg-white/10 text-slate-200 hover:bg-white/15'
          }`}
        >
          <span className="text-lg">{fan.silent ? '🔇' : '🔊'}</span>
          Silent {!subscribed ? '🔒' : fan.silent ? 'ON' : 'OFF'}
        </button>
      </div>
    </div>
  );
}
