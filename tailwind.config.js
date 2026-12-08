/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Allow triggering dark mode for dashboard
  theme: {
    extend: {
      colors: {
        // Customer Site (Light Theme colors)
        customer: {
          primary: '#16A34A',      // Fresh green
          primaryDark: '#15803D',
          accent: '#F59E0B',       // Warm amber
          background: '#FFFFFF',
          surface: '#F9FAFB',
          border: '#E5E7EB',
          textPrimary: '#111827',
          textSecondary: '#6B7280',
        },
        // Dashboard Site (Light Theme colors)
        dashboard: {
          background: '#F8FAFC',   // slate-50
          surface: '#FFFFFF',      // white
          surfaceHover: '#F1F5F9', // slate-100
          border: '#E2E8F0',       // slate-200
          accent: '#10B981',       // Emerald
          accentMuted: '#D1FAE5',  // Emerald-100
          textPrimary: '#0F172A',  // slate-900
          textSecondary: '#475569',// slate-600
          textMuted: '#64748B',    // slate-500
          danger: '#EF4444',
          warning: '#F59E0B',
          success: '#10B981',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 15px rgba(16, 185, 129, 0.15)',
      }
    },
  },
  plugins: [],
}
