/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",        // all files in app folder
    "./components/**/*.{js,ts,jsx,tsx}", // all components
  ],
  theme: {
    screens: {
      'lg': '980px',
    },
    extend: {
      fontFamily: {
        sans: ['Raleway', 'sans-serif'], // default font for Tailwind
      },
    },
  },
  plugins: [],
};
