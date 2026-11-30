/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF7F3',
        nude: {
          light: '#F6E9E3',
          DEFAULT: '#EBD3CB',
          dark: '#DDB8AC',
        },
        terracotta: {
          light: '#C99A85',
          DEFAULT: '#B7826B',
          dark: '#9A6753',
        },
        sage: {
          light: '#C6CFBD',
          DEFAULT: '#A9B5A0',
          dark: '#8C9A82',
        },
        ink: '#2B2024',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        soft: '20px',
      },
      boxShadow: {
        soft: '0 12px 40px -18px rgba(43, 32, 36, 0.18)',
        softer: '0 20px 60px -24px rgba(43, 32, 36, 0.14)',
      },
    },
  },
  plugins: [],
};
