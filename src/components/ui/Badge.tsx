import React from 'react';
import { cn } from '../../lib/utils';

export type BadgeVariant =
  | 'neutral'
  | 'primary'
  | 'navy'
  | 'blue'
  | 'cyan'
  | 'yellow'
  | 'success'
  | 'warning'
  | 'error';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-surface-secondary text-ink-secondary border border-line',
  primary: 'bg-brand-orange-subtle text-brand-primary',
  navy: 'bg-brand-navy text-white',
  blue: 'bg-brand-blue-subtle text-brand-blue',
  cyan: 'bg-brand-cyan-subtle text-brand-cyan-text',
  yellow: 'bg-brand-yellow text-brand-navy',
  success: 'bg-feedback-success-subtle text-feedback-success',
  warning: 'bg-feedback-warning-subtle text-feedback-warning',
  error: 'bg-feedback-error-subtle text-feedback-error-text',
};

/** Compact status or category pill using WCAG-verified token pairs. */
export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  className,
  children,
  ...props
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold whitespace-nowrap',
        VARIANT_CLASSES[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
