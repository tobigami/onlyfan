import { useState } from 'react';

const ITEMS = [
  { q: 'Is the airflow real?', a: 'Yes. The cooling is cloud-native and fully observable via Prometheus.' },
  { q: 'Do you support enterprise wind scaling?', a: 'Absolutely. Multi-AZ breeze with active-active failover.' },
  { q: 'Can I self-host my fan?', a: 'Enterprise plan only. Kubernetes operator coming Q4.' },
  { q: 'Is the AI actually necessary?', a: 'No. But our investors required it for the Series B.' },
  { q: 'Does this actually cool my room?', a: "No. It's a parody site. Just chill 🌀" },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
            FAQ
          </p>
          <h2 className="text-balance text-3xl font-black tracking-tight text-white md:text-5xl">
            Frequently asked <span className="gradient-text">questions</span>.
          </h2>
        </div>

        <div className="space-y-3">
          {ITEMS.map((it, i) => {
            const isOpen = open === i;
            return (
              <button
                key={i}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="glass block w-full rounded-xl p-5 text-left transition hover:bg-white/[0.08]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-base font-semibold text-white">{it.q}</span>
                  <span className={`text-xl text-slate-400 transition ${isOpen ? 'rotate-45' : ''}`}>+</span>
                </div>
                {isOpen && <p className="mt-3 text-sm text-slate-400">{it.a}</p>}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
