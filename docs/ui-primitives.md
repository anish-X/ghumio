# Ghumio UI Primitives (`src/components/ui/`)

All primitives consume CSS/Tailwind design tokens from [`src/index.css`](../src/index.css) and [`tailwind.config.js`](../tailwind.config.js), enforce `44px` (`min-h-touch`) minimum mobile touch targets, `16px` (`text-base sm:text-sm`) input typography on mobile to prevent iOS zoom, and `focus-visible` keyboard rings.

## Components

| Primitive | File | Key Props |
| --- | --- | --- |
| `Button` | [`Button.tsx`](../src/components/ui/Button.tsx) | `variant` (`'primary' \| 'secondary' \| 'ghost' \| 'danger'`), `size` (`'sm' \| 'md' \| 'lg'`), `loading`, `disabled` |
| `Input` | [`Input.tsx`](../src/components/ui/Input.tsx) | `label`, `error`, `hint`, standard `<input>` props |
| `Select` | [`Select.tsx`](../src/components/ui/Select.tsx) | `label`, `error`, `options` (`{ value, label, disabled }[]`) |
| `Checkbox` | [`SelectionControls.tsx`](../src/components/ui/SelectionControls.tsx) | `label`, standard `<input type="checkbox">` props |
| `RadioGroup` | [`SelectionControls.tsx`](../src/components/ui/SelectionControls.tsx) | `name`, `legend`, `value`, `onChange`, `options` |
| `Modal` | [`Dialog.tsx`](../src/components/ui/Dialog.tsx) | `open`, `onOpenChange`, `title`, `description`, `maxWidthClass` (built on `@radix-ui/react-dialog`) |
| `Sheet` | [`Dialog.tsx`](../src/components/ui/Dialog.tsx) | `open`, `onOpenChange`, `title`, `description`, `side` (`'right' \| 'left'`), `headerAction`, `footer` (built on `@radix-ui/react-dialog`) |
| `Card` | [`Card.tsx`](../src/components/ui/Card.tsx) | `interactive`, `padded` |
| `Badge` | [`Badge.tsx`](../src/components/ui/Badge.tsx) | `variant` (`'neutral' \| 'primary' \| 'navy' \| 'blue' \| 'cyan' \| 'yellow' \| 'success' \| 'warning' \| 'error'`) |
| `PriceDisplay` | [`PriceDisplay.tsx`](../src/components/ui/PriceDisplay.tsx) | `amountNPR`, `originalAmountNPR`, `unitLabel`, `size` (`'sm' \| 'md' \| 'lg'`) |
| `RatingDisplay` | [`RatingDisplay.tsx`](../src/components/ui/RatingDisplay.tsx) | `rating`, `reviewCount` |
| `EmptyState` | [`EmptyState.tsx`](../src/components/ui/EmptyState.tsx) | `icon`, `title`, `description`, `action` |
| `Skeleton` | [`Skeleton.tsx`](../src/components/ui/Skeleton.tsx) | `rounded` (`'md' \| 'lg' \| 'full'`) |
| `Stepper` | [`Stepper.tsx`](../src/components/ui/Stepper.tsx) | `value`, `onChange`, `min`, `max`, `label`, `unitLabel` (`44x44px` +/- buttons) |

## Usage Examples

```tsx
import { Button, Input, Modal, PriceDisplay, Stepper } from '../ui';

<Button variant="primary" size="md" loading={isSaving}>
  Confirm Booking
</Button>

<Input label="Full Name" placeholder="Aarav Sharma" error={nameError} />

<Stepper value={travelers} onChange={setTravelers} min={1} max={12} label="Travelers" />

<PriceDisplay amountNPR={68500} originalAmountNPR={74000} unitLabel="/ person" />
```
