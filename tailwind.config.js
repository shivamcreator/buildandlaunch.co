/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './src/app/**/*.{js,ts,jsx,tsx}',
    './src/app/globals.css',
    './src/app/page.tsx',
    './public/**/*.svg',
  ],
  theme: {
    extend: {
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        loaderBar: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 1s ease-in',
        fadeInUp: 'fadeInUp 1s ease-out',
        spinSlow: 'spinSlow 3s linear infinite',
        loaderBar: 'loaderBar 2.5s cubic-bezier(0.4,0,0.2,1) infinite',
      },
    },
  },
  safelist: [
    'animate-fadeIn',
    'animate-fadeInUp',
    'animate-spin-slow',
    'animate-loaderBar',
    'delay-500',
    'animate-pulse',
  ],
  plugins: [],
};
