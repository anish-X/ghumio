import React from 'react';
import { formatNPR } from '../../lib/utils';
import { cn } from '../../lib/utils';

export interface PriceDisplayProps {
  amountNPR: number;
  originalAmountNPR?: number;
  unitLabel?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/** Consistent NPR currency display with optional strikethrough price and unit label. */
export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  amountNPR,
  originalAmountNPR,
  unitLabel,
  size = 'md',
  className,
}) => {
  const sizeClass =
    size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-sm' : 'text-lg';

  return (
    <div className={cn('flex flex-col', className)}>
      {originalAmountNPR && originalAmountNPR > amountNPR && (
        <span className="text-xs text-ink-muted line-through">
          {formatNPR(originalAmountNPR)}
        </span>
      )}
      <div className="flex items-baseline gap-1">
        <span className={cn('font-black text-ink-primary', sizeClass)}>
          {formatNPR(amountNPR)}
        </span>
        {unitLabel && (
          <span className="text-xs text-ink-muted font-medium">{unitLabel}</span>
        )}
      </div>
    </div>
  );
};
