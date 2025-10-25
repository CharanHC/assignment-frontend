/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        darkbg: "#1f2125",
        panel: "#2a2f33",
        pill: "#0f1114"
      },
      boxShadow: {
        soft: "0 4px 24px rgba(0,0,0,0.45)"
      },
      borderRadius: {
        xl2: "18px"
      }
    },
  },
  plugins: [],
}
