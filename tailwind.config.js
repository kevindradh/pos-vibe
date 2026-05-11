/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0F172A',
        secondary: '#64748B',
        tertiary: '#4F46E5',
        neutral: '#F1F5F9',
        surface: '#FFFFFF',
        'on-primary': '#FFFFFF',
        // Extended palette
        'tertiary-hover': '#4338CA',
        'tertiary-light': '#EEF2FF',
        'danger': '#EF4444',
        'danger-light': '#FEF2F2',
        'success': '#10B981',
        'success-light': '#ECFDF5',
        'warning': '#F59E0B',
        'warning-light': '#FFFBEB',
        'border': '#E2E8F0',
        'sidebar': '#0F172A',
        'sidebar-hover': '#1E293B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '20px',
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(0,0,0,0.07), 0 1px 2px -1px rgba(0,0,0,0.07)',
        modal: '0 20px 60px -10px rgba(0,0,0,0.25)',
        btn: '0 1px 2px 0 rgba(79,70,229,0.15)',
      },
    },
  },
  plugins: [],
}
