import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0b0c',
        foreground: '#f2f0eb',
        surface: '#141518',
        phone: '#101114',
        card: '#181a1e',
        muted: '#1c1e22',
        'muted-foreground': '#8c8a84',
        border: 'rgb(242 240 235 / 12%)',
        input: '#0e0f11',
        primary: '#e8e4dc',
        'primary-foreground': '#0a0b0c',
        secondary: '#1c1e22',
        'secondary-foreground': '#f2f0eb',
        ring: '#d8dce4',
        bubble: '#1c1e22',
        pay: '#5a9e78',
        'pay-foreground': '#07140c',
        danger: '#c45c4a',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', '"Open Sans"', '"Helvetica Neue"', 'sans-serif'],
        display: ['Georgia', 'serif'],
        mono: ['SF Mono', 'Menlo', 'Monaco', 'Consolas', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
      },
      transitionDuration: {
        quick: '150ms',
        fast: '250ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
  plugins: [],
}
export default config