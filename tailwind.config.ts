import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        crimson: {
          300: '#D9115A',
          400: '#D9115A',
          500: '#A6123A',
          600: '#8C0303',
          700: '#8C0303',
        },
        cream: {
          DEFAULT: '#F2E4DC',
        },
        lime: {
          400: '#BCD955',
        },
        charcoal: {
          DEFAULT: '#1a1a1a',
        },
      },
    },
  },
  plugins: [],
}

export default config
