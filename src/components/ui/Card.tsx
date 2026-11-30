import React from 'react';
import { cn } from '../../lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  padded?: boolean;
}

/** Elevated surface card backed by design tokens. */
export const Card: React.FC<CardProps> = ({
  interactive = false,
  padded = false,
  className,
  children,
  ...props
}) => {
  return (
    <div
      className={cn(
        'bg-surface rounded-2xl border border-line shadow-card',
        interactive && 'card-hover-lift cursor-pointer',
        padded && 'p-card-pad',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
