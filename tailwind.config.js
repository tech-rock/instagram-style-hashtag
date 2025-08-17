/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        instagram: {
          primary: '#0095f6',
          secondary: '#00376b',
          gray: '#8e8e93',
          lightGray: '#fafafa',
        },
      },
    },
  },
  plugins: [],
} 