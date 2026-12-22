/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#090B10',
        panel: '#11151D',
        elevated: '#181E29',
        accent: '#3B82F6',
        'accent-light': '#60A5FA',
        muted: '#9299A6',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 60px rgba(59, 130, 246, 0.12)',
      },
    },
  },
  plugins: [],
};
