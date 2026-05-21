/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      keyframes: {
        'spin-fan': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        drift: {
          '0%': { transform: 'translate3d(-10vw, 0, 0) rotate(0deg)' },
          '100%': { transform: 'translate3d(110vw, 0, 0) rotate(720deg)' },
        },
        sway: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        'spin-fan': 'spin-fan var(--fan-dur, 1s) linear infinite',
        drift: 'drift var(--drift-dur, 6s) linear infinite',
        sway: 'sway 3s ease-in-out infinite',
      },
      fontFamily: {
        lcd: ['"Share Tech Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
