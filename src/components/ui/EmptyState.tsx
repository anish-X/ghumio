import React from 'react';
import { cn } from '../../lib/utils';

export interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

/** Consistent empty-state card for zero results or empty lists. */
export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
  className,
}) => {
  return (
    <div
      className={cn(
        'bg-surface rounded-2xl border border-line p-8 sm:p-12 text-center shadow-card',
        className
      )}
    >
      <div className="w-14 h-14 rounded-full bg-brand-orange-subtle text-brand-orange mx-auto flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-ink-primary">{title}</h3>
      <p className="text-sm text-ink-secondary mt-1.5 max-w-md mx-auto">
        {description}
      </p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
};
