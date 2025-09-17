/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: 'hsl(170, 80%, 50%)',
        danger: 'hsl(0, 70%, 50%)',
        primary: 'hsl(210, 90%, 55%)',
        success: 'hsl(140, 60%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        warning: 'hsl(40, 80%, 50%)',
        background: 'hsl(210, 30%, 98%)',
        'neutral-100': 'hsl(210, 30%, 95%)',
        'neutral-900': 'hsl(210, 30%, 15%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 30%, 15%, 0.1)',
        'modal': '0 12px 32px hsla(210, 30%, 15%, 0.16)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
    },
  },
  plugins: [],
}