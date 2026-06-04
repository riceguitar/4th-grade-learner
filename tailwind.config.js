/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        kraft: '#d9b88a', kraftd: '#c4a06d', paper: '#fbf3e2', paper2: '#f3e7cd',
        ink: '#4a3b2a', inksoft: '#6b5740', glow: '#ffd66e', glowsoft: '#ffe7a3',
        leaf: '#5f9e5a', leafd: '#4d8c4a', berry: '#b9543f', rose: '#d99a8e',
        sky1: '#222a52', sky2: '#3c4a86', sky3: '#6b6fa6', good: '#3f8f5f', plum: '#7e5a86',
      },
      fontFamily: {
        hand: ['"Marker Felt"', '"Chalkboard SE"', '"Comic Sans MS"', 'cursive'],
        serif: ['"Iowan Old Style"', '"Palatino Linotype"', 'Georgia', 'serif'],
      },
      keyframes: {
        fade: { '0%': { opacity: 0, transform: 'translateY(8px)' }, '100%': { opacity: 1, transform: 'none' } },
        bob: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-7px)' } },
        pop: { '0%': { transform: 'scale(.8)', opacity: 0 }, '60%': { transform: 'scale(1.06)' }, '100%': { transform: 'scale(1)', opacity: 1 } },
      },
      animation: { fade: 'fade .5s ease', bob: 'bob 2.6s ease-in-out infinite', pop: 'pop .4s ease' },
    },
  },
  plugins: [],
}
