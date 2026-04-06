/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        bungee: ['"Bungee Shade"', 'cursive'],
        rubik: ['Rubik', 'sans-serif'],
      },
      colors: {
        roblox: {
          blue: '#0066FF',
          green: '#00B06F',
          yellow: '#FFB800',
          gray: '#52525B',
          sky: '#87CEEB',
          ground: '#4B974B',
          skin: '#F5C882',
        },
      },
    },
  },
  plugins: [],
}
