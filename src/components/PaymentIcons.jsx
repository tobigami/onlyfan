// Inline SVG logos cho các phương thức thanh toán phổ biến ở VN.
// Style theo brand color thật, không phụ thuộc CDN ngoài.

export function MomoIcon({ size = 40 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <rect width="64" height="64" rx="14" fill="#a50064" />
      <text
        x="32"
        y="40"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontWeight="900"
        fontStyle="italic"
        fontSize="22"
        fill="#fff"
      >
        MoMo
      </text>
    </svg>
  );
}

export function VnpayIcon({ size = 40 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <rect width="64" height="64" rx="14" fill="#fff" stroke="#1a5b95" strokeWidth="2" />
      <text x="32" y="28" textAnchor="middle" fontFamily="ui-sans-serif, system-ui" fontWeight="900" fontSize="14" fill="#ec1c24">VN</text>
      <text x="32" y="46" textAnchor="middle" fontFamily="ui-sans-serif, system-ui" fontWeight="900" fontSize="14" fill="#1a5b95">PAY</text>
    </svg>
  );
}

export function ZalopayIcon({ size = 40 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <rect width="64" height="64" rx="14" fill="#0068ff" />
      <text x="32" y="42" textAnchor="middle" fontFamily="ui-sans-serif, system-ui" fontWeight="900" fontSize="34" fill="#fff">Z</text>
    </svg>
  );
}

export function ShopeepayIcon({ size = 40 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <rect width="64" height="64" rx="14" fill="#ee4d2d" />
      {/* shopping bag outline */}
      <path
        d="M22 26 v-3 a10 10 0 0 1 20 0 v3"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M18 26 h28 l-2 22 a4 4 0 0 1 -4 4 h-16 a4 4 0 0 1 -4 -4 z"
        fill="#fff"
      />
      <text x="32" y="46" textAnchor="middle" fontFamily="ui-sans-serif, system-ui" fontWeight="900" fontSize="13" fill="#ee4d2d">$</text>
    </svg>
  );
}

export function VisaMasterIcon({ size = 40 }) {
  return (
    <svg viewBox="0 0 80 64" width={(size * 80) / 64} height={size}>
      {/* Visa card */}
      <rect x="0" y="0" width="50" height="64" rx="8" fill="#1a1f71" />
      <text
        x="25"
        y="40"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui"
        fontWeight="900"
        fontStyle="italic"
        fontSize="14"
        fill="#fff"
        letterSpacing="1"
      >
        VISA
      </text>
      {/* Mastercard circles */}
      <g transform="translate(48 14)">
        <circle cx="12" cy="18" r="14" fill="#eb001b" />
        <circle cx="22" cy="18" r="14" fill="#f79e1b" opacity="0.92" />
      </g>
    </svg>
  );
}
