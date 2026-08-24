/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
        cursive: ['"Alex Brush"', '"Sacramento"', 'cursive'],
      },
      colors: {
        background: {
          default: 'rgba(var(--bg-default), <alpha-value>)',
          surface: 'rgba(var(--bg-surface), <alpha-value>)',
          elevated: 'rgba(var(--bg-elevated), <alpha-value>)',
          border: 'rgba(var(--bg-border), <alpha-value>)',
        },
        accent: {
          primary: 'rgba(var(--accent-primary), <alpha-value>)',
          dim: 'rgba(var(--accent-dim), <alpha-value>)',
        },
        content: {
          primary: 'rgba(var(--text-primary), <alpha-value>)',
          secondary: 'rgba(var(--text-secondary), <alpha-value>)',
          muted: 'rgba(var(--text-muted), <alpha-value>)',
          subtle: 'rgba(var(--text-subtle), <alpha-value>)',
        }
      },
      backgroundImage: {
      },
      boxShadow: {
        'glow-sm': '0 0 8px rgba(139, 92, 246, 0.4)',
        'glow-md': '0 0 20px rgba(139, 92, 246, 0.3)',
        'glow-lg': '0 0 60px rgba(139, 92, 246, 0.2)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 48px rgba(0,0,0,0.6)',
        'mockup': '0 20px 60px rgba(0,0,0,0.5)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      screens: {
        'xs': '375px',
        '3xl': '1920px',
      },
    },
  },
  plugins: [],
}
