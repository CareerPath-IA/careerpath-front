/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B35',
        secondary: '#004E89',
        accent: '#F7B801',
        background: {
          light: '#FAFBFC',
          dark: '#0A0E27',
        },
        card: {
          light: '#FFFFFF',
          dark: '#1A1F3A',
        },
        text: {
          light: '#2D3748',
          dark: '#F1F5F9',
        },
        textSecondary: {
          light: '#718096',
          dark: '#CBD5E0',
        },
        border: {
          light: '#E2E8F0',
          dark: '#2D3748',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

