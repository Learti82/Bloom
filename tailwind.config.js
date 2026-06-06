/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FDF8F3',
          50: '#FFFDFB',
          100: '#FDF8F3',
          200: '#F6ECE0',
          300: '#EDDBC8',
        },
        sage: {
          DEFAULT: '#8FAF8A',
          light: '#AFC7AB',
          dark: '#6E9168',
          50: '#F1F5F0',
        },
        brown: {
          DEFAULT: '#2C1810',
          light: '#5C4A40',
          muted: '#8A7A70',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(44, 24, 16, 0.12)',
        'soft-lg': '0 24px 60px -20px rgba(44, 24, 16, 0.18)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s ease-out forwards',
      },
    },
  },
  plugins: [],
}
