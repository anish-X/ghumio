import React, { useId } from 'react';
import { cn } from '../../lib/utils';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
}

/** Accessible checkbox with a 44px minimum touch target row. */
export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  id,
  className,
  ...props
}) => {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <label
      htmlFor={inputId}
      className={cn(
        'inline-flex items-center gap-3 min-h-touch py-1.5 cursor-pointer select-none text-sm text-ink-primary',
        className
      )}
    >
      <input
        id={inputId}
        type="checkbox"
        className="w-5 h-5 rounded border-line-strong text-brand-primary accent-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
        {...props}
      />
      <span>{label}</span>
    </label>
  );
};

export interface RadioOption {
  value: string;
  label: string;
}

export interface RadioGroupProps {
  name: string;
  legend?: string;
  value: string;
  onChange: (value: string) => void;
  options: RadioOption[];
  className?: string;
}

/** Accessible radio group with 44px minimum touch target per option. */
export const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  legend,
  value,
  onChange,
  options,
  className,
}) => {
  return (
    <fieldset className={cn('space-y-1', className)}>
      {legend && (
        <legend className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
          {legend}
        </legend>
      )}
      {options.map((opt) => (
        <label
          key={opt.value}
          className="flex items-center gap-3 min-h-touch py-1 cursor-pointer select-none text-sm text-ink-secondary hover:text-ink-primary"
        >
          <input
            type="radio"
            name={name}
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
            className="w-4 h-4 accent-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
          />
          <span className={value === opt.value ? 'font-semibold text-ink-primary' : undefined}>
            {opt.label}
          </span>
        </label>
      ))}
    </fieldset>
  );
};
