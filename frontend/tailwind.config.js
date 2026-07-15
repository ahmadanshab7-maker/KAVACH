/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        kavach: {
          bg: "#060b12",
          panel: "#0b1320",
          panel2: "#111c2d",
          border: "#203049",
          cyan: "#21d4fd",
          green: "#35f29a",
          amber: "#f7c948",
        },
      },
      boxShadow: {
        glow: "0 0 30px rgba(33, 212, 253, 0.16)",
      },
    },
  },
  plugins: [],
};
