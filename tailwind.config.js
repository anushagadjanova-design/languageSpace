/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#080D1B',
        'bg-alt': '#10182B',
        card: '#151F35',
        gold: {
          DEFAULT: '#D8AD65',
          soft: '#E8CB97',
          deep: '#A9803F',
        },
        ink: '#F5F2EC',
        muted: '#A4ADC0',
        jade: '#C8553D',
        thames: '#5B7CB8',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        hanzi: ['"Noto Serif SC"', '"Songti SC"', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(0,0,0,0.55)',
        gold: '0 0 0 1px rgba(216,173,101,0.35), 0 12px 40px -12px rgba(216,173,101,0.25)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #E8CB97 0%, #D8AD65 50%, #A9803F 100%)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
      },
    },
  },
  plugins: [],
}
