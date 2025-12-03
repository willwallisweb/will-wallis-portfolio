/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        accent: '#6366f1',
        accentMuted: '#c7d2fe',
        ink: {
          50: '#f8fafc',
          100: '#eef2ff',
          500: '#0f172a',
          700: '#020617',
        },
        surface: {
          DEFAULT: '#f9fafb',
          dark: '#0b1120',
        },
      },
      boxShadow: {
        card: '0 20px 60px -25px rgba(79, 70, 229, 0.35)',
        soft: '0 10px 40px -20px rgba(15, 23, 42, 0.35)',
      },
      backgroundImage: {
        'grid-glow':
          'radial-gradient(circle at 1px 1px, rgba(99, 102, 241, 0.2) 1px, transparent 0)',
        'hero-gradient':
          'radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.25), transparent 45%), radial-gradient(circle at 80% 0%, rgba(59, 130, 246, 0.2), transparent 35%)',
      },
    },
  },
  plugins: [],
  darkMode: 'media',
};
