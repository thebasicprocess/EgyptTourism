import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
        },
        sand: {
          50: '#fdf8f1',
          100: '#f5e6d3',
          200: '#e8d4b8',
          300: '#d4b896',
          400: '#c49a6c',
          500: '#b8864d',
          600: '#a67339',
          700: '#8a5d2c',
          800: '#704b24',
          900: '#5c3d1f',
        },
      },
    },
  },
  plugins: [],
}
export default config
