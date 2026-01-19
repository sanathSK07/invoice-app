/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F172A', // Slate 900
          light: '#334155',   // Slate 700
        },
        accent: {
          DEFAULT: '#4F46E5', // Indigo 600
          hover: '#4338CA',   // Indigo 700
        },
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        background: {
          light: '#F8FAFC', // Slate 50
          dark: '#020617',  // Slate 950
        },
        surface: {
          light: '#FFFFFF',
          dark: '#1E293B',  // Slate 800
        }
      },
      fontFamily: {
        sans: ['System'], // Use system font stack for native feel
      }
    },
  },
  plugins: [],
}
