/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      primary: ["Poppins", "serif"],
      secondary: ["Rubik Wet Paint", "system-ui"],
      tittle: ["Acme", "sans-serif"],
      roboto: ["Roboto", "sans-serif"]
    },
    screens: {
      's' : "314px",
      'xs': '350px',
      'sm': '577px',
      'md': '768px',
      'lg': '996px',
      'xl': '1100px',
      '2xl': '1350px'
   },
  extend: {
    colors: {
      orange: "#FF5200",
    },
  },
},  

    plugins: [require('tailwind-scrollbar-hide')],
  };
