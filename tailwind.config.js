/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#FDF8F3',
        surface: '#FFFFFF',
        'surface-secondary': '#F5EFE8',
        primary: '#C4622D',
        'primary-light': '#E8A07A',
        'primary-dark': '#8E4220',
        fig: '#6B3FA0',
        sage: '#5B8B5A',
        'text-primary': '#2D1B0E',
        'text-secondary': '#7A6855',
        'text-muted': '#B0A090',
        border: '#E8DDD0',
        'border-light': '#F0EAE0',
        'swipe-save': '#4CAF6E',
        'swipe-bin': '#E85444',
        'swipe-view': '#4A7FC1',
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
