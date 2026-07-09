import forms from '@tailwindcss/forms'
import typography from '@tailwindcss/typography'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Palm/emerald themed palette (deeper, premium greens)
        primary: '#064e3b', // emerald-900
        primaryGreen: '#065f46', // emerald-800
        accent: '#16a34a', // emerald-500
        success: '#166534',
        successLight: '#dcfce7',
        page: '#f8f9fa',
        card: '#ffffff',
        textPrimary: '#0f172a',
        textMuted: '#6b7280',
      },
      borderRadius: {
        xl: '14px',
      },
      boxShadow: {
        panel: '0 14px 32px rgba(15, 23, 42, 0.06)',
      },
    },
  },
  plugins: [forms, typography],
}
