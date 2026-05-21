const COLS = [
  {
    title: 'Product',
    links: ['Fan Simulator', 'AC Engine', 'Breeze Analytics', 'Cooling API', 'Changelog'],
  },
  {
    title: 'Resources',
    links: ['Docs', 'Status', 'Community', 'Blog', 'Wind Whitepaper'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers (3)', 'Press', 'Brand', 'Contact'],
  },
  {
    title: 'Legal',
    links: ['Privacy', 'Terms', 'DPA', 'Cookie Settings', 'Wind License'],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950/50 py-14">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 md:grid-cols-5">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 text-lg font-black text-white">
            <span>🌀</span>
            <span>Only<span className="gradient-text">Fans</span></span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            The internet's most advanced fan platform.
          </p>
          <p className="mt-4 text-[10px] text-slate-600">
            SOC2 · ISO 27001 · HIPAA-Cool · 99.999% Airflow SLA
          </p>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-400">
              {c.title}
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {c.links.map((l) => (
                <li key={l}>
                  <a className="hover:text-white" href="#">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/5 px-4 pt-6 text-xs text-slate-500 md:flex-row">
        <span>© 2026 Breeze Infrastructure, Inc. All rights reserved.</span>
        <span>Made with ❤️ & 0 watts of real cooling.</span>
      </div>
    </footer>
  );
}
