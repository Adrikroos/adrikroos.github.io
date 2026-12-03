/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#08070d',
        panel: '#0e0d16',
        line: '#1e1c2e',
        ember: {
          DEFAULT: '#ff7a1a',
          soft: '#ffa25c',
          deep: '#d94f00',
        },
        neon: {
          DEFAULT: '#ff2d78',
          soft: '#ff6ea1',
          deep: '#c40e56',
        },
        mist: '#a8a3b8',
        frost: '#eceaf2',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Consolas', 'monospace'],
      },
      animation: {
        'float-slow': 'float 9s ease-in-out infinite',
        'float-slower': 'float 13s ease-in-out infinite reverse',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        blink: 'blink 1.1s step-end infinite',
        'scroll-dot': 'scrollDot 2s ease-in-out infinite',
        'spin-slow': 'spin 14s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-28px) translateX(14px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        scrollDot: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '70%': { transform: 'translateY(14px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
