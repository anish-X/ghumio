/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "rgb(var(--brand-orange-rgb) / <alpha-value>)",
          "orange-hover": "rgb(var(--brand-orange-hover-rgb) / <alpha-value>)",
          "orange-subtle": "rgb(var(--brand-orange-subtle-rgb) / <alpha-value>)",
          primary: "rgb(var(--brand-primary-rgb) / <alpha-value>)",
          "primary-hover": "rgb(var(--brand-primary-hover-rgb) / <alpha-value>)",
          yellow: "rgb(var(--brand-yellow-rgb) / <alpha-value>)",
          "yellow-subtle": "rgb(var(--brand-yellow-subtle-rgb) / <alpha-value>)",
          cyan: "rgb(var(--brand-cyan-rgb) / <alpha-value>)",
          "cyan-text": "rgb(var(--brand-cyan-text-rgb) / <alpha-value>)",
          "cyan-subtle": "rgb(var(--brand-cyan-subtle-rgb) / <alpha-value>)",
          blue: "rgb(var(--brand-blue-rgb) / <alpha-value>)",
          "blue-hover": "rgb(var(--brand-blue-hover-rgb) / <alpha-value>)",
          "blue-subtle": "rgb(var(--brand-blue-subtle-rgb) / <alpha-value>)",
          navy: "rgb(var(--brand-navy-rgb) / <alpha-value>)",
          "navy-light": "rgb(var(--brand-navy-light-rgb) / <alpha-value>)",
          "navy-muted": "rgb(var(--brand-navy-muted-rgb) / <alpha-value>)",
        },
        surface: {
          DEFAULT: "rgb(var(--surface-rgb) / <alpha-value>)",
          warm: "rgb(var(--bg-warm-rgb) / <alpha-value>)",
          secondary: "rgb(var(--surface-secondary-rgb) / <alpha-value>)",
          subtle: "rgb(var(--surface-subtle-rgb) / <alpha-value>)",
        },
        ink: {
          primary: "rgb(var(--text-primary-rgb) / <alpha-value>)",
          secondary: "rgb(var(--text-secondary-rgb) / <alpha-value>)",
          muted: "rgb(var(--text-muted-rgb) / <alpha-value>)",
        },
        line: {
          DEFAULT: "rgb(var(--border-rgb) / <alpha-value>)",
          strong: "rgb(var(--border-strong-rgb) / <alpha-value>)",
        },
        feedback: {
          success: "rgb(var(--success-rgb) / <alpha-value>)",
          "success-subtle": "rgb(var(--success-subtle-rgb) / <alpha-value>)",
          warning: "rgb(var(--warning-rgb) / <alpha-value>)",
          "warning-subtle": "rgb(var(--warning-subtle-rgb) / <alpha-value>)",
          error: "rgb(var(--error-rgb) / <alpha-value>)",
          "error-text": "rgb(var(--error-text-rgb) / <alpha-value>)",
          "error-subtle": "rgb(var(--error-subtle-rgb) / <alpha-value>)",
          info: "rgb(var(--info-rgb) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: [
          "Plus Jakarta Sans",
          "Inter",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
        float: "var(--shadow-float)",
        dropdown: "var(--shadow-dropdown)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        "2xl": "var(--radius-2xl)",
        "3xl": "var(--radius-3xl)",
      },
      spacing: {
        touch: "var(--space-touch)",
        "control-x": "var(--space-control-x)",
        "control-y": "var(--space-control-y)",
        "card-pad": "var(--space-card-pad)",
      },
    },
  },
  plugins: [],
};
