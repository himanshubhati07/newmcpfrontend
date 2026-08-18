/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: { extend: { colors: { primary: '#2563EB', 'primary-dark': '#1D4ED8', canvas: '#F8FAFC', surface: '#FFFFFF', ink: '#0F172A', muted: '#64748B', line: '#E2E8F0', success: '#16A34A', warning: '#D97706', danger: '#DC2626' }, fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] }, borderRadius: { card: '16px', button: '10px' } } },
  plugins: [],
};


