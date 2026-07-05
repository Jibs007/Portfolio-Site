/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        geist: ['Geist', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#02090f', // ocean floor / page base
        deep: '#043240', // sunlight-zone teal
        ice: '#7ed0e0', // bioluminescent accent
        mist: '#d6eef2', // body text on dark
        foam: '#eaf6f8', // headings on dark
      },
    },
  },
  plugins: [],
}
