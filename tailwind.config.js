/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        gradientPinkRed: 'linear-gradient(to right, #ec008c, #fc6767)',
      },
    },
  },
  plugins: [],
};
