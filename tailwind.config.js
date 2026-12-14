/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#08090D',
        surface: '#10131B',
        lime: {
          electric: '#A6FF4D',
        },
        blue: {
          electric: '#6B7CFF',
        },
        ink: '#F4F4F4',
        muted: '#8B909C',
        hud: 'rgba(255, 255, 255, 0.12)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-hud':
          'linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-hud': '48px 48px',
      },
    },
  },
  plugins: [],
}
