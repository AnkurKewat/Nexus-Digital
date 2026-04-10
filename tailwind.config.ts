import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nexus: {
          surface: '#050505', // Deep Obsidian Base
          'surface-low': '#0a0a0a', // Tonal Dark
          'surface-high': '#1a1a1a', // Border/Divider Dark
          'surface-highest': '#121212', // Elevated Dark
          primary: '#ffffff', // High-Contrast Light Text
          secondary: '#4f46e5', // Indigo Accent
          accent: '#4f46e5', // Direct Indigo
          'on-surface': '#ffffff', // Main Text
          'on-surface-variant': '#a3a3a3', // Muted Text
          outline: '#262626', // Dark Border
        }
      },
      borderRadius: {
        'nexus-xl': '8px', // Standard architectural rounding
      },
      fontFamily: {
        display: ['Inter', 'sans-serif'], // Professional editorial look
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'nexus-overlay': 'linear-gradient(rgba(14, 14, 14, 0.8), rgba(14, 14, 14, 0.8))',
      },
      backdropBlur: {
        'nexus': '24px', // Heavier smoked glass effect
      }
    },
  },
  plugins: [],
}

export default config
