/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        bluesky: "#4992F8",
        blues: "#1672F3",
      },
      fontFamily: {
        regular: ['Poppins-Regular'],
        bold: ['Poppins-Bold'],
      },
    },
  },
  plugins: [],
};
