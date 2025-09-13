module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: "#f7f2ef",
          100: "#efe0d3",
          500: "#7b4f36",
          700: "#5b3828",
        },
      },
    },
  },
  plugins: [],
};
