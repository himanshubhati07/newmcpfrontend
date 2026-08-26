/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FFFFFF',
        ink: '#111827',
        muted: '#6B7280',
        primary: '#2563EB',
        danger: '#DC2626',
        border: '#D1D5DB',
        surface: '#F9FAFB',
        success: '#15803D',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        panel: '16px',
      },
    },
  },
  plugins: [],
}
