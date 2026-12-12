/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0A1428',
        dark: '#020617',
        gold: '#F59E0B',
        skyrush: '#E11D48',
      },
    },
  },
  plugins: [],
};
