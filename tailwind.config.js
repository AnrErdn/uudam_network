/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",        // all files in app folder
    "./components/**/*.{js,ts,jsx,tsx}", // all components
  ],
  theme: {
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '980px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      fontFamily: {
        sans: ['Raleway', 'sans-serif'], // default font for Tailwind
      },
    },
  },
  plugins: [],
};