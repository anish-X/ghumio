# Ghumio Design Tokens

Single source of truth: [`src/index.css`](../src/index.css) (`:root` CSS custom properties), mapped to Tailwind utilities in [`tailwind.config.js`](../tailwind.config.js).

## 1. Color Tokens

### Brand
| Token | Value | Tailwind Class | Usage |
| --- | --- | --- | --- |
| `--brand-orange` | `#f45b18` | `bg-brand-orange` / `text-brand-orange` | Logo accent, icons, large display highlights |
| `--brand-orange-hover` | `#df4810` | `bg-brand-orange-hover` | Decorative hover states |
| `--brand-orange-subtle` | `#fff2eb` | `bg-brand-orange-subtle` | Tinted icon containers & highlights |
| `--brand-primary` | `#d64106` | `bg-brand-primary` | Primary CTA buttons with `#ffffff` text (4.55:1 AA) |
| `--brand-primary-hover` | `#b83503` | `bg-brand-primary-hover` | Primary CTA hover state (5.66:1 AA) |
| `--brand-yellow` | `#ffb91f` | `bg-brand-yellow` | Promo badges (paired with `#101d45` text) |
| `--brand-yellow-subtle` | `#fff9eb` | `bg-brand-yellow-subtle` | Soft warning / highlight surface |
| `--brand-cyan` | `#08c5c9` | `bg-brand-cyan` | Brand accent |
| `--brand-cyan-text` | `#0b7d80` | `text-brand-cyan-text` | Accessible cyan text on light/subtle backgrounds |
| `--brand-cyan-subtle` | `#e6fafb` | `bg-brand-cyan-subtle` | Soft cyan badge/container background |
| `--brand-blue` | `#1769f5` | `bg-brand-blue` / `text-brand-blue` | Links, active states, secondary highlights |
| `--brand-blue-hover` | `#0e56d1` | `bg-brand-blue-hover` | Blue hover state |
| `--brand-blue-subtle` | `#eef4fe` | `bg-brand-blue-subtle` | Active pill / subtle blue background |
| `--brand-navy` | `#101d45` | `bg-brand-navy` / `text-brand-navy` | Primary headings, dark headers, footer |
| `--brand-navy-light` | `#1a2a5e` | `bg-brand-navy-light` | Dark hover / borders |
| `--brand-navy-muted` | `#324068` | `bg-brand-navy-muted` | Muted dark accents |

### Surfaces, Text, Borders & Feedback
| Token | Value | Tailwind Class | Usage |
| --- | --- | --- | --- |
| `--bg-warm` | `#fffcf7` | `bg-surface-warm` | Page background |
| `--surface` | `#ffffff` | `bg-surface` | Cards, panels, modals |
| `--surface-secondary` | `#f7f8fa` | `bg-surface-secondary` | Subtle inputs, recessed sections |
| `--surface-subtle` | `#f1f4f9` | `bg-surface-subtle` | Table headers, hover pills |
| `--text-primary` | `#101d45` | `text-ink-primary` | Headings & primary body copy |
| `--text-secondary` | `#57647e` | `text-ink-secondary` | Descriptions & secondary metadata |
| `--text-muted` | `#616c82` | `text-ink-muted` | Captions, labels, timestamps |
| `--border` | `#e8eaf0` | `border-line` | Default card & divider borders |
| `--border-strong` | `#d7dbe5` | `border-line-strong` | Form inputs & emphasized borders |
| `--success` | `#15803d` | `text-feedback-success` | Success indicators |
| `--success-subtle` | `#e8f8ee` | `bg-feedback-success-subtle` | Success badge fill |
| `--warning` | `#966010` | `text-feedback-warning` | Warning text on light/subtle fill |
| `--warning-subtle` | `#fff9eb` | `bg-feedback-warning-subtle` | Warning badge fill |
| `--error` | `#dc2626` | `bg-feedback-error` | Error borders & danger fills |
| `--error-text` | `#b91c1c` | `text-feedback-error-text` | Error text on `#fee2e2` / `#ffffff` |
| `--error-subtle` | `#fee2e2` | `bg-feedback-error-subtle` | Error badge/banner fill |
| `--info` | `#1769f5` | `text-feedback-info` | Informational indicators |

## 2. Radius, Shadow & Spacing Tokens

- **Radius**: `--radius-sm` (`0.5rem`), `--radius-md` (`0.75rem`), `--radius-lg` (`1rem`), `--radius-xl` (`1.25rem`), `--radius-2xl` (`1.5rem`), `--radius-3xl` (`1.75rem`)
- **Shadows**: `--shadow-card`, `--shadow-card-hover`, `--shadow-float`, `--shadow-dropdown`
- **Spacing**: `--space-touch` (`2.75rem` / `44px`), `--space-control-x` (`1rem`), `--space-control-y` (`0.625rem`), `--space-card-pad` (`1.5rem`)

## 3. WCAG 2.1 Contrast Audit

Threshold: **4.5:1** for normal text, **3.0:1** for large text (`>= 18pt` or `>= 14pt` bold).

| Foreground | Background | Before | After | Status |
| --- | --- | --- | --- | --- |
| `--text-primary` (`#101d45`) | `#ffffff` | 16.36:1 | 16.36:1 | PASS (AAA) |
| `--text-primary` (`#101d45`) | `#fffcf7` | 15.98:1 | 15.98:1 | PASS (AAA) |
| `--text-secondary` (`#57647e`) | `#ffffff` | 5.95:1 | 5.95:1 | PASS (AA) |
| `--text-secondary` (`#57647e`) | `#fffcf7` | 5.81:1 | 5.81:1 | PASS (AA) |
| `--text-muted` (`#8f9bb3` → `#616c82`) | `#ffffff` | **2.80:1 (FAIL)** | **5.28:1** | PASS (AA) |
| `--text-muted` (`#8f9bb3` → `#616c82`) | `#fffcf7` | **2.73:1 (FAIL)** | **5.16:1** | PASS (AA) |
| `--text-muted` (`#8f9bb3` → `#616c82`) | `#f7f8fa` | **2.62:1 (FAIL)** | **4.97:1** | PASS (AA) |
| `#ffffff` | `--brand-orange` (`#f45b18`) → `--brand-primary` (`#d64106`) | **3.30:1 (AA-large only)** | **4.55:1** | PASS (AA) |
| `#ffffff` | `--brand-orange-hover` (`#df4810`) → `--brand-primary-hover` (`#b83503`) | **4.14:1 (AA-large only)** | **5.66:1** | PASS (AA) |
| `#ffffff` | `--brand-blue` (`#1769f5`) | 4.80:1 | 4.80:1 | PASS (AA) |
| `#ffffff` | `--brand-navy` (`#101d45`) | 16.36:1 | 16.36:1 | PASS (AAA) |
| `--brand-navy` (`#101d45`) | `--brand-yellow` (`#ffb91f`) | 9.51:1 | 9.51:1 | PASS (AAA) |
| `--brand-navy` (`#101d45`) | `--brand-cyan` (`#08c5c9`) | 7.67:1 | 7.67:1 | PASS (AAA) |
| `--brand-cyan` (`#08c5c9`) → `--brand-cyan-text` (`#0b7d80`) | `--brand-cyan-subtle` (`#e6fafb`) | **1.97:1 (FAIL)** | **4.56:1** | PASS (AA) |
| `--success` (`#15803d`) | `--success-subtle` (`#e8f8ee`) | 4.56:1 | 4.56:1 | PASS (AA) |
| `--warning` (`#b7791f` → `#966010`) | `--warning-subtle` (`#fff9eb`) | **3.51:1 (AA-large only)** | **5.03:1** | PASS (AA) |
| `--error` (`#dc2626`) → `--error-text` (`#b91c1c`) | `--error-subtle` (`#fee2e2`) | **3.95:1 (AA-large only)** | **5.30:1** | PASS (AA) |
