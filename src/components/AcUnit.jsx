export default function AcUnit({ on, temp, swing }) {
  if (!on) return null;
  return (
    <div className="pointer-events-none fixed left-1/2 top-20 z-20 -translate-x-1/2 md:left-auto md:right-6 md:translate-x-0">
      <svg viewBox="0 0 240 110" className="h-24 w-56 drop-shadow-xl md:h-28 md:w-72">
        <defs>
          <linearGradient id="ac-body" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#f8fafc" />
            <stop offset="1" stopColor="#cbd5e1" />
          </linearGradient>
          <clipPath id="ac-vent-clip">
            <rect x="14" y="46" width="212" height="22" rx="3" />
          </clipPath>
        </defs>

        {/* thân máy */}
        <rect x="2" y="4" width="236" height="68" rx="10" fill="url(#ac-body)" stroke="#94a3b8" />

        {/* nhãn temp LCD */}
        <rect x="14" y="14" width="56" height="22" rx="4" fill="#0f172a" />
        <text
          x="42"
          y="31"
          textAnchor="middle"
          fontFamily="'Share Tech Mono', monospace"
          fontSize="16"
          fill="#67e8f9"
        >
          {temp}°C
        </text>
        <circle cx="222" cy="22" r="4" fill="#22d3ee" />

        {/* khoang gió (nền tối) */}
        <rect x="14" y="46" width="212" height="22" rx="3" fill="#0f172a" />

        {/* lá đảo gió — animate scaleY (dày-mỏng-dày) khi swing on, tạo cảm giác tilt forward/back */}
        <g clipPath="url(#ac-vent-clip)">
          {[51, 57, 63].map((y, i) => (
            <rect
              key={y}
              className={`louver-slat${swing ? ' is-swinging' : ''}`}
              x="20"
              y={y - 1.5}
              width="200"
              height="3"
              rx="1.5"
              fill="#e2e8f0"
              style={{ animationDelay: `${i * 0.18}s` }}
            />
          ))}
        </g>

        {/* chân gắn tường */}
        <rect x="20" y="70" width="200" height="6" fill="#94a3b8" />

        {/* gió bay xuống — khi swing thì các tia hơi nghiêng */}
        <g
          style={{
            transformOrigin: '120px 80px',
            transition: 'transform 0.6s',
          }}
        >
          {[40, 80, 120, 160, 200].map((x, i) => (
            <line
              key={x}
              x1={x}
              y1={80}
              x2={x}
              y2={100}
              stroke="#7dd3fc"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.7"
              style={{
                animation: `sway ${1.2 + i * 0.15}s ease-in-out infinite`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
