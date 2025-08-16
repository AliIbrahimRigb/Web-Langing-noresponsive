/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // هنا بيحدد فين يدور على الكلاسات
  ],
  theme: {
    extend: {
      fontFamily: {
        myFont: ['myFont', 'sans-serif'],
      },
      fontFamily: {
        libertinus: ['"Libertinus Serif"', 'serif'],
      },
       boxShadow: {
        around: "0 0 10px rgba(0,0,0,0.3)", // شادو من كل الزوايا
      },
    },
  },
  plugins: [],
};
