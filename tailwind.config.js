/** @type {import('tailwindcss').Config} */
export default {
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
          default: '#17150F',
          surface: '#1f1d17',
          elevated: '#27251f',
          border: '#2f2d27',
        },
        accent: {
          primary: '#e3dac9',
          dim: '#c8ba9d',
        },
        content: {
          primary: '#ffffff',
          secondary: '#a1a1aa',
          muted: '#52525b',
          subtle: '#3f3f46',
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
