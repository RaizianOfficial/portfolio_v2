/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#121212",
        charcoal: "#1A1A1A",
        surface: "#1E1E1E",
        borderDark: "#2A2A2A",
        borderLight: "#3A3A3A",
        neonAccent: "#00F0FF",
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Syne', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
      }
    },
  },
  plugins: [],
}
