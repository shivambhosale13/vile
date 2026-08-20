/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        nature: {
          darkest: '#08140B',
          dark: '#0D2114',
          surface: '#122D1C',
          card: '#163823',
          border: '#234E32',
          accent: '#2E7D46',
          light: '#EAF5EC',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F3E5AB',
          dark: '#AA820A',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Playfair Display', 'serif'],
        sans: ['var(--font-jakarta)', 'Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        'glow-green': '0 0 25px rgba(46, 125, 70, 0.25)',
        'glow-gold': '0 0 25px rgba(212, 175, 55, 0.2)',
      },
    },
  },
  plugins: [],
};

export default config;
