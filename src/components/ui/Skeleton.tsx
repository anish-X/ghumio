import React from 'react';
import { cn } from '../../lib/utils';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  rounded?: 'md' | 'lg' | 'full';
}

/** Accessible loading placeholder block. */
export const Skeleton: React.FC<SkeletonProps> = ({
  rounded = 'lg',
  className,
  ...props
}) => {
  const radiusClass =
    rounded === 'full' ? 'rounded-full' : rounded === 'md' ? 'rounded-md' : 'rounded-lg';

  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse bg-surface-subtle', radiusClass, className)}
      {...props}
    />
  );
};
