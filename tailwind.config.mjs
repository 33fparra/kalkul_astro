/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: '#1B4FD8',
        'primary-dark': '#1440B8',
        'primary-light': '#EEF3FD',
        success: '#0EA371',
        'success-dark': '#0A8059',
        'success-light': '#E8F7F2',
        danger: '#E53E3E',
        'danger-light': '#FEF2F2',
        surface: '#F8FAFC',
        border: '#E2E8F0',
        'text-main': '#1A202C',
        'text-muted': '#64748B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(0,0,0,0.06), 0 1px 2px -1px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 12px 0 rgba(0,0,0,0.08)',
        result: '0 0 0 1px rgba(14,163,113,0.2), 0 4px 16px rgba(14,163,113,0.1)',
      }
    },
  },
  plugins: [],
};
