/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(142, 72%, 47%)',
        accent: 'hsl(210, 90%, 55%)',
        background: 'hsl(210, 40%, 98%)',
        surface: 'hsl(0, 0%, 100%)',
        text: 'hsl(210, 30%, 15%)',
        muted: 'hsl(210, 30%, 35%)',
        dark: {
          bg: 'hsl(210, 15%, 10%)',
          surface: 'hsl(210, 15%, 15%)',
          text: 'hsl(210, 15%, 85%)',
          muted: 'hsl(210, 15%, 65%)',
        }
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 40%, 15%, 0.08)',
        'modal': '0 12px 28px hsla(210, 40%, 15%, 0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.22,1,0.36,1)',
        'bounce-in': 'bounceIn 0.4s cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}