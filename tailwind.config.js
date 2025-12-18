/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e8f5fb',
          100: '#d1ebf7',
          200: '#a3d7ef',
          300: '#75c3e7',
          400: '#49a8dc', // Main brand blue
          500: '#3a86b0',
          600: '#2d6887',
          700: '#204a5e',
          800: '#133036',
          900: '#06161b',
        },
        secondary: {
          50: '#e6ebf2',
          100: '#ccd7e5',
          200: '#99afcb',
          300: '#6687b1',
          400: '#335f97',
          500: '#012965', // Main brand navy
          600: '#012151',
          700: '#01193d',
          800: '#001028',
          900: '#000814',
        },
        accent: {
          50: '#e8f5fb',
          100: '#d1ebf7',
          200: '#a3d7ef',
          300: '#75c3e7',
          400: '#49a8dc',
          500: '#3a86b0',
          600: '#2d6887',
          700: '#204a5e',
          800: '#133036',
          900: '#06161b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
