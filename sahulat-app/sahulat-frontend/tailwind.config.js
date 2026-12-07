/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#0B6E75", deep: "#084C52", soft: "#D9EEEF" },
        gold: { DEFAULT: "#FFB81C", soft: "#FFF1CC" },
        emerald: { 50: "#EEF7F8", 100: "#D9EEEF", 200: "#B8DDE0", 300: "#8CC6CB", 400: "#0B6E75", 500: "#0B6E75", 600: "#0B6E75" },
        ink: "#0D1B2A",
        paper: "#F1F5F7",
      },
      fontFamily: { display: ["Gabarito", "sans-serif"], body: ['"Hanken Grotesk"', "sans-serif"] },
      boxShadow: { glow: "3px 3px 0 #0D1B2A", gold: "3px 3px 0 #0D1B2A" },
    },
  },
  plugins: [],
};
