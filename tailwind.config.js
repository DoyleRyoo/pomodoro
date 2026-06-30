/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Material 3 / Core Palettes (Calm Blue Theme)
        primary: "#5B6EE1",
        primaryContainer: "#E8EAFF",
        secondary: "#2F9E8F",
        secondaryContainer: "#DDF7F2",
        tertiary: "#A060C8",
        background: "#F7F8FC",
        surface: "#FFFFFF",
        surfaceVariant: "#EEF1F7",
        textPrimary: "#1F2937",
        textSecondary: "#6B7280",
        
        // State-Driven Chromaticity (Focus / Break states)
        baseDark: "#0F172A",
        focusPrimary: "#E11D48",
        breakPrimary: "#059669",
        longBreakPrimary: "#A060C8",
      },
      borderRadius: {
        card: "28px",
        button: "16px",
        chip: "999px",
      },
      // Material 3 Spacing System (8px Grid baseline)
      spacing: {
        m3x1: "8px",
        m3x2: "16px",
        m3x3: "24px",
        m3x4: "32px",
        m3x5: "40px",
      },
      // Material 3 Typography System Mappings
      fontSize: {
        'display-timer': ['72px', { lineHeight: '1', letterSpacing: '-0.025em', fontWeight: '700' }],
        'page-title': ['24px', { lineHeight: '1.25', letterSpacing: '-0.02em', fontWeight: '700' }],
        'section-title': ['18px', { lineHeight: '1.4', fontWeight: '700' }],
        'body-text': ['16px', { lineHeight: '1.5', fontWeight: '400' }],
        'button-text': ['15px', { lineHeight: '1.25', fontWeight: '600' }],
        'caption-text': ['12px', { lineHeight: '1.3', fontWeight: '500' }],
      },
      // Material 3 Elevation shadows
      boxShadow: {
        'm3-elevation-1': '0px 1px 3px 1px rgba(0, 0, 0, 0.15), 0px 1px 2px 0px rgba(0, 0, 0, 0.30)',
        'm3-elevation-2': '0px 2px 6px 2px rgba(0, 0, 0, 0.15), 0px 1px 2px 0px rgba(0, 0, 0, 0.30)',
        'm3-elevation-3': '0px 4px 8px 3px rgba(0, 0, 0, 0.15), 0px 1px 3px 0px rgba(0, 0, 0, 0.30)',
      }
    },
  },
  plugins: [],
}
