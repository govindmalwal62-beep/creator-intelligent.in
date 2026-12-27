// Design tokens. Palette steps are overridden so existing classes pick them up.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: { colors: {
    slate: { 50: '#F8FAFC', 200: '#E5E7EB', 500: '#64748B', 600: '#64748B', 900: '#111827' },
    indigo: { 600: '#4F46E5' }, emerald: { 600: '#16A34A' }, amber: { 600: '#D97706' }, rose: { 600: '#DC2626' },
  } } },
  plugins: [],
};
