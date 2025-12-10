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
        voltix: {
          blue: '#147BFF',   // Azul Eléctrico principal
          black: '#000000',  // Fondo principal
          dark: '#1A1A1A',   // Superficies secundarias (cards, navbar)
          white: '#FFFFFF',  // Texto principal
          accent: '#FFC107', // Amarillo para acciones secundarias/hover
          gray: {
            100: '#F5F5F5',
            200: '#E5E5E5',
            800: '#262626',
            900: '#171717',
          }
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)'],       // Texto cuerpo
        heading: ['var(--font-montserrat)'], // Títulos
      },
    },
  },
  plugins: [],
}
export default config