import React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

/** Accessible centered modal built on Radix Dialog (focus trap, Esc, scroll lock). */
export const Modal: React.FC<ModalProps> = ({
  open,
  onOpenChange,
  title,
  description,
  children,
  maxWidthClass = 'max-w-lg',
}) => {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
        <DialogPrimitive.Content
          aria-describedby={description ? undefined : undefined}
          className={cn(
            'fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2',
            'bg-surface rounded-2xl border border-line p-6 shadow-float max-h-[90vh] overflow-y-auto',
            'focus:outline-none',
            maxWidthClass
          )}
        >
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-line">
            <div>
              <DialogPrimitive.Title className="text-lg font-black text-ink-primary">
                {title}
              </DialogPrimitive.Title>
              {description && (
                <DialogPrimitive.Description className="text-xs text-ink-secondary mt-1">
                  {description}
                </DialogPrimitive.Description>
              )}
            </div>
            <DialogPrimitive.Close
              aria-label="Close dialog"
              className="min-w-touch min-h-touch -m-2 inline-flex items-center justify-center rounded-lg text-ink-secondary hover:text-ink-primary hover:bg-surface-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              <X className="w-5 h-5" />
            </DialogPrimitive.Close>
          </div>
          <div className="pt-4">{children}</div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};

export interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  side?: 'right' | 'left';
  headerAction?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

/** Accessible slide-over drawer built on Radix Dialog. */
export const Sheet: React.FC<SheetProps> = ({
  open,
  onOpenChange,
  title,
  description,
  side = 'right',
  headerAction,
  footer,
  children,
}) => {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />
        <DialogPrimitive.Content
          className={cn(
            'fixed inset-y-0 z-50 w-full max-w-xs bg-surface shadow-float flex flex-col justify-between p-6 overflow-y-auto focus:outline-none',
            side === 'right' ? 'right-0 border-l border-line' : 'left-0 border-r border-line'
          )}
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-line gap-2">
              <div>
                <DialogPrimitive.Title className="font-bold text-base text-ink-primary">
                  {title}
                </DialogPrimitive.Title>
                {description && (
                  <DialogPrimitive.Description className="text-xs text-ink-secondary mt-0.5">
                    {description}
                  </DialogPrimitive.Description>
                )}
              </div>
              <div className="flex items-center gap-1">
                {headerAction}
                <DialogPrimitive.Close
                  aria-label="Close drawer"
                  className="min-w-touch min-h-touch inline-flex items-center justify-center rounded-lg text-ink-secondary hover:text-ink-primary hover:bg-surface-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                >
                  <X className="w-5 h-5" />
                </DialogPrimitive.Close>
              </div>
            </div>
            {children}
          </div>
          {footer && <div className="pt-4 mt-4 border-t border-line shrink-0">{footer}</div>}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};
