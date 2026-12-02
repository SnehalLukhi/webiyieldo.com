/** @type {import('tailwindcss').Config} */
// Palette: warm graphite + off-white, with an electric jade primary.
// Channel values live in CSS variables (src/index.css) so there is one source of truth.
const c = (name) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        graphite: { DEFAULT: c('graphite'), 800: c('graphite-800'), 700: c('graphite-700'), 600: c('graphite-600') },
        paper: c('paper'),
        sage: { DEFAULT: c('sage'), 50: c('sage-50'), 200: c('sage-200') },
        jade: { 300: c('jade-300'), 400: c('jade-400'), 500: c('jade-500'), 600: c('jade-600'), 700: c('jade-700'), 800: c('jade-800'), 900: c('jade-900') },
        line: c('line'),
        body: c('body'),
        mute: c('mute'),
        fog: c('fog'),
      },
      fontFamily: {
        display: ['Manrope', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        sans: ['"Public Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      borderRadius: { card: '16px' },
      boxShadow: {
        card: 'inset 0 1px 0 rgba(255,255,255,0.9), 0 1px 2px rgba(22,24,29,0.05), 0 8px 24px -16px rgba(22,24,29,0.18)',
        lift: 'inset 0 1px 0 rgba(255,255,255,0.9), 0 2px 4px rgba(22,24,29,0.06), 0 22px 40px -22px rgba(4,120,87,0.38)',
        panel: '0 24px 60px -28px rgba(22,24,29,0.45)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(0.99)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-7px)' },
        },
      },
      animation: {
        rise: 'rise 0.35s cubic-bezier(0.22, 1, 0.36, 1) both',
        floaty: 'floaty 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
