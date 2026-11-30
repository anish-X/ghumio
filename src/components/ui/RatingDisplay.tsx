import React from 'react';
import { Star } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface RatingDisplayProps {
  rating: number;
  reviewCount?: number;
  className?: string;
}

/** Star rating and optional review count indicator. */
export const RatingDisplay: React.FC<RatingDisplayProps> = ({
  rating,
  reviewCount,
  className,
}) => {
  return (
    <span className={cn('inline-flex items-center gap-1 text-xs font-bold text-ink-primary', className)}>
      <Star className="w-3.5 h-3.5 fill-brand-yellow text-brand-yellow shrink-0" aria-hidden="true" />
      <span>{rating.toFixed(1)}</span>
      {typeof reviewCount === 'number' && (
        <span className="font-medium text-ink-muted">({reviewCount})</span>
      )}
    </span>
  );
};
