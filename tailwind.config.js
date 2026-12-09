/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['InterVariable', 'Inter', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      colors: {
        cream: {
          DEFAULT: '#FFF8F0',
          line: '#E5E2EB',
        },
        ink: {
          DEFAULT: '#201D30',
          soft: '#74717F',
          mute: '#A2A0AA',
        },
        berry: {
          50: '#F5F2F8',
          100: '#EEEBEF',
          200: '#E9E5F1',
          500: '#7C4F90',
          600: '#7151A5',
          700: '#5E3F8C',
        },
        flame: {
          50: '#FFF5E9',
          100: '#FFEFDC',
          200: '#FFECD4',
          400: '#FFB65C',
          500: '#FF9615',
          600: '#C1410E',
        },
        ocean: {
          50: '#EDF5F9',
          100: '#D9E9F1',
          500: '#2E89B4',
          600: '#1F6385',
        },
        crimson: {
          50: '#FDECEE',
          500: '#B42335',
        },
        leaf: {
          50: '#E8F7EC',
          500: '#1F8A5F',
        },
        gold: {
          50: '#FEF8E2',
          100: '#FDF0C2',
          500: '#F2C53D',
        },
        slatey: {
          50: '#E8EBED',
          500: '#5B6B7A',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(32, 29, 48, 0.04), 0 10px 28px -18px rgba(32, 29, 48, 0.22)',
        pop: '0 12px 28px -14px rgba(113, 81, 165, 0.55)',
      },
    },
  },
  plugins: [],
};