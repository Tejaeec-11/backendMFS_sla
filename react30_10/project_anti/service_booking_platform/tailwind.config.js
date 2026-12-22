/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        canvas: '#FFFFFF',
        subtle: '#F7F7F7',
        hoverbg: '#F2F2F2',
        ink: '#171717',
        muted: '#737373',
        placeholder: '#A3A3A3',
        line: '#E5E5E5',
      },
    },
  },
  plugins: [],
};
