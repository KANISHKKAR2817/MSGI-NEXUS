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
        obsidian: {
          950: '#030712',
          900: '#060B18',
          850: '#091024',
          800: '#0D1730',
        },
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
          950: '#060B18',
        },
        gold: {
          50: '#FDFBF7',
          100: '#FAF5EA',
          200: '#F3E7CA',
          300: '#EBD8A9',
          400: '#E5C158',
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
      boxShadow: {
        'glass-sm': '0 4px 16px rgba(0, 0, 0, 0.25)',
        'glass-md': '0 8px 32px rgba(0, 0, 0, 0.36)',
        'glass-lg': '0 16px 48px rgba(0, 0, 0, 0.45)',
        'gold-glow': '0 0 24px rgba(212, 175, 55, 0.28)',
        'gold-glow-lg': '0 0 36px rgba(212, 175, 55, 0.38)',
      },
    },
  },
  plugins: [],
}
