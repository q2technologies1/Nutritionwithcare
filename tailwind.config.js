/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: '#FFF5F6',
        blushDark: '#F7E7EB',
        petal: '#F9CDD5',
        berry: '#7D2940',
        berryDark: '#3B1520',
        roseAccent: '#D85B7B',
        olive: '#7F864E',
        ink: '#4A3F3B',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
    },
  },
  plugins: [],
};
