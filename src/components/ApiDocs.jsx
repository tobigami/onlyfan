const ENDPOINTS = [
  { method: 'POST', path: '/v1/fan/start', desc: 'Boots a fan instance in selected region.' },
  { method: 'POST', path: '/v1/fan/rotate', desc: 'Triggers oscillation. Requires Pro.' },
  { method: 'POST', path: '/v1/ac/freeze', desc: 'Sets AC compressor to Arctic Mode.' },
  { method: 'GET', path: '/v1/breeze/analytics', desc: 'Streams real-time wind telemetry.' },
];

const SAMPLE = `import { FanSDK } from "@only-fans/sdk";

const fan = new FanSDK(process.env.BREEZE_API_KEY);

await fan.rotate({
  speed: "enterprise",
  oscillation: true,
  region: "ap-southeast-1",
});

const wind = await fan.analytics.stream({
  metric: "p99_breeze_latency",
});`;

const METHOD_COLOR = {
  GET: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
  POST: 'bg-sky-500/15 text-sky-300 ring-sky-500/30',
  PUT: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
  DELETE: 'bg-rose-500/15 text-rose-300 ring-rose-500/30',
};

export default function ApiDocs() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
            Cooling API
          </p>
          <h2 className="text-balance text-3xl font-black tracking-tight text-white md:text-5xl">
            Programmable <span className="gradient-text">wind primitives</span>.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-400">
            REST + gRPC. Idempotent. Region-aware. 100M rpm rate-limited (Enterprise).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="glass rounded-2xl p-1 lg:col-span-3">
            <div className="rounded-xl bg-[#0b1220] p-4 font-mono text-[13px] leading-relaxed text-slate-200">
              <div className="mb-2 flex items-center gap-1.5 text-[10px] text-slate-500">
                <span className="h-2 w-2 rounded-full bg-rose-400/70" />
                <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                <span className="ml-2 tracking-widest">EXAMPLE.JS</span>
              </div>
              <pre className="whitespace-pre-wrap text-cyan-100">{SAMPLE}</pre>
            </div>
          </div>

          <div className="lg:col-span-2">
            <ul className="space-y-2">
              {ENDPOINTS.map((e) => (
                <li
                  key={e.path}
                  className="glass flex items-start gap-3 rounded-xl p-3"
                >
                  <span
                    className={`mt-0.5 inline-block rounded px-2 py-0.5 text-[10px] font-bold tracking-widest ring-1 ${METHOD_COLOR[e.method]}`}
                  >
                    {e.method}
                  </span>
                  <div>
                    <div className="font-mono text-sm text-white">{e.path}</div>
                    <div className="text-xs text-slate-400">{e.desc}</div>
                  </div>
                </li>
              ))}
            </ul>
            <a className="mt-3 inline-block text-xs text-sky-300 hover:underline" href="#">
              Read full Cooling API docs →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
