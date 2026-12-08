/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#05070D',
          900: '#080B12',
          850: '#0B1019',
          800: '#101724',
          700: '#16202F',
        },
        cyan: {
          core: '#22D3EE',
          soft: '#67E8F9',
          deep: '#0E7490',
        },
        gold: {
          core: '#F5C451',
          soft: '#FCE3A4',
          deep: '#B8860B',
        },
        violet: {
          core: '#8B5CF6',
          soft: '#C4B5FD',
        },
        text: {
          dim: '#7C8AA0',
          main: '#C9D4E3',
          light: '#EAF2FB',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        title: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        body: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      animation: {
        'float': 'float 7s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 4s ease-in-out infinite',
        'blink': 'blink 1s steps(2, start) infinite',
        'scan': 'scan 6s linear infinite',
        'marquee': 'marquee 38s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.85' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(900%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      backgroundImage: {
        'grid-faint': "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
}
