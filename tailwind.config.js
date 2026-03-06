/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FACC15", // Electric Gold
        secondary: "#18181B", // Zinc 900
        dark: "#09090B", // Deepest Black (Ye missing tha isliye error aaya)
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 20px rgba(250, 204, 21, 0.5)',
      }
    },
  },
  plugins: [],
}