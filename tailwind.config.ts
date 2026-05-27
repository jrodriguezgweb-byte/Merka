import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#fffdf7',
        ink: '#253031',
        mint: '#e4f2e9',
        sage: '#dcebd8',
        sand: '#eef4ef',
        pine: '#076530',
        moss: '#4f7a5f',
      },
      boxShadow: {
        card: '0 16px 40px -24px rgba(37, 48, 49, 0.28)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      fontFamily: {
        sans: ['Avenir Next', 'Nunito', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
