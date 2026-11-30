/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "var(--brand-orange)",
          "orange-hover": "var(--brand-orange-hover)",
          "orange-subtle": "var(--brand-orange-subtle)",
          primary: "var(--brand-primary)",
          "primary-hover": "var(--brand-primary-hover)",
          yellow: "var(--brand-yellow)",
          "yellow-subtle": "var(--brand-yellow-subtle)",
          cyan: "var(--brand-cyan)",
          "cyan-text": "var(--brand-cyan-text)",
          "cyan-subtle": "var(--brand-cyan-subtle)",
          blue: "var(--brand-blue)",
          "blue-hover": "var(--brand-blue-hover)",
          "blue-subtle": "var(--brand-blue-subtle)",
          navy: "var(--brand-navy)",
          "navy-light": "var(--brand-navy-light)",
          "navy-muted": "var(--brand-navy-muted)",
        },
        surface: {
          DEFAULT: "var(--surface)",
          warm: "var(--bg-warm)",
          secondary: "var(--surface-secondary)",
          subtle: "var(--surface-subtle)",
        },
        ink: {
          primary: "var(--text-primary)",
          secondary: "var(--text-secondary)",
          muted: "var(--text-muted)",
        },
        line: {
          DEFAULT: "var(--border)",
          strong: "var(--border-strong)",
        },
        feedback: {
          success: "var(--success)",
          "success-subtle": "var(--success-subtle)",
          warning: "var(--warning)",
          "warning-subtle": "var(--warning-subtle)",
          error: "var(--error)",
          "error-text": "var(--error-text)",
          "error-subtle": "var(--error-subtle)",
          info: "var(--info)",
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
