/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef7ff",
          100: "#d9edff",
          600: "#0b5cff",
          800: "#0a2a66"
        },
        accent: {
          500: "#d3a42e"
        }
      }
    }
  },
  plugins: []
};
