/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#181818",       // near-black text
        paper: "#ffffff",     // pure white sections
        mist: "#e4e2de",      // light warm-grey sections
        stone: "#c7c3bc",     // darker grey sections (about teaser)
        sand: "#cdb9a3",      // warm accent used in placeholder art
      },
      fontFamily: {
        display: ["Archivo", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
};
