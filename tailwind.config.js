/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#651629',
          dark: '#42101D',
          deep: '#2E0A14',
          soft: '#8A3A4D',
          mist: '#B9707F',
        },
        wine: {
          DEFAULT: '#42101D',
          deep: '#2E0A14',
        },
        beige: {
          DEFAULT: '#E8D8C5',
          dark: '#D5BE9D',
          deep: '#C3A87F',
        },
        ivory: '#F7F1E9',
        champagne: {
          DEFAULT: '#D5BE9D',
          deep: '#A9895C',
        },
        wood: '#A9805B',
        wooddark: '#7A5A3A',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Tajawal', 'serif'],
        body: ['Jost', 'Tajawal', 'sans-serif'],
        arabic: ['Tajawal', '"Cormorant Garamond"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
        luxe: '0.18em',
      },
      animation: {
        'float-slow': 'floaty 7s ease-in-out infinite',
        'float-slower': 'floaty 11s ease-in-out infinite',
        shimmer: 'shimmer 2.6s linear infinite',
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) both',
        'spin-slow': 'spin 14s linear infinite',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
