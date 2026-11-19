/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#F0F4F8',
          100: '#D9E2EC',
          200: '#BCCCDC',
          300: '#9FB3C8',
          400: '#829AB1',
          500: '#627D98',
          600: '#486581',
          700: '#334E68',
          800: '#1E3E62',
          900: '#0B192C',
          950: '#060D17',
        },
        gold: {
          50: '#FDFBF7',
          100: '#FAF5EA',
          200: '#F3E7CA',
          300: '#EBD8A9',
          400: '#DFC481',
          500: '#D4AF37', // Champagne Gold
          600: '#C5A059',
          700: '#A3803C',
          800: '#7E6129',
          900: '#543F17',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Cinzel', 'Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
