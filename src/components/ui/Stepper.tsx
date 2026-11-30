import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface StepperProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  label?: string;
  unitLabel?: string;
  className?: string;
}

/** Numeric +/- stepper with guaranteed 44x44px minimum touch targets. */
export const Stepper: React.FC<StepperProps> = ({
  value,
  onChange,
  min = 1,
  max = 99,
  label = 'Quantity',
  unitLabel,
  className,
}) => {
  const decrement = () => onChange(Math.max(min, value - 1));
  const increment = () => onChange(Math.min(max, value + 1));

  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      <button
        type="button"
        onClick={decrement}
        disabled={value <= min}
        aria-label={`Decrease ${label}`}
        className="min-w-touch min-h-touch inline-flex items-center justify-center rounded-lg border border-line-strong bg-surface text-ink-primary hover:bg-surface-secondary disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
      >
        <Minus className="w-4 h-4" />
      </button>
      <span className="min-w-[3.5rem] text-center text-sm font-bold text-ink-primary">
        {value}
        {unitLabel ? ` ${unitLabel}` : ''}
      </span>
      <button
        type="button"
        onClick={increment}
        disabled={value >= max}
        aria-label={`Increase ${label}`}
        className="min-w-touch min-h-touch inline-flex items-center justify-center rounded-lg border border-line-strong bg-surface text-ink-primary hover:bg-surface-secondary disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
};
