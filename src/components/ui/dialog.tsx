'use client';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';
import { X } from 'lucide-react';
import { Button } from './button';

const DialogPrimitiveRoot = DialogPrimitive.Root;
const DialogTriggerC = DialogPrimitive.Trigger;
const DialogPortalC = DialogPrimitive.Portal;
const DialogOverlayC = DialogPrimitive.Overlay;
const DialogContentC = DialogPrimitive.Content;
const DialogTitleC = DialogPrimitive.Title;
const DialogDescriptionC = DialogPrimitive.Description;
const DialogCloseC = DialogPrimitive.Close;

export interface DialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  defaultOpen?: boolean;
  modal?: boolean;
  children: React.ReactNode;
}

export const DialogRoot = ({ children, ...props }: DialogProps) => {
  return (
    <DialogPrimitiveRoot {...props}>
      {children}
    </DialogPrimitiveRoot>
  );
};

DialogRoot.displayName = 'DialogRoot';

export const DialogTriggerButton = forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof DialogTriggerC>
>(({ className, children, ...props }, ref) => {
  return (
    <DialogTriggerC asChild>
      <Button ref={ref} className={cn(className)} {...props}>
        {children}
      </Button>
    </DialogTriggerC>
  );
});

DialogTriggerButton.displayName = 'DialogTriggerButton';

export const DialogPortalComponent = DialogPortalC;
export const DialogCloseComponent = DialogCloseC;

export const DialogOverlayComponent = forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DialogOverlayC>
>(({ className, ...props }, ref) => {
  return (
    <DialogOverlayC
      ref={ref}
      className={cn(
        'fixed inset-0 z-[var(--z-modal-backdrop)] bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
        className
      )}
      {...props}
    />
  );
});

DialogOverlayComponent.displayName = 'DialogOverlayComponent';

export const DialogContentComponent = forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DialogContentC> & { size?: 'sm' | 'md' | 'lg' | 'xl' | 'full' }
>(({ className, size = 'md', children, ...props }, ref) => {
  const sizeStyles = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    full: 'max-w-4xl',
  };

  return (
    <DialogPortalComponent>
      <DialogOverlayComponent />
      <DialogContentC
        ref={ref}
        className={cn(
          'fixed z-[var(--z-modal)] bg-bg-elevated rounded-xl shadow-2xl border border-border-primary',
          'data-[state=open]:animate-in data-[state=closed]:animate-out',
          'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
          'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
          'data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]',
          'data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]',
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {children}
        <DialogCloseComponent
          className="absolute right-4 top-4 rounded-md p-1 text-text-tertiary hover:text-text-primary hover:bg-bg-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          aria-label="Close dialog"
        >
          <X className="h-4 w-4" />
        </DialogCloseComponent>
      </DialogContentC>
    </DialogPortalComponent>
  );
});

DialogContentComponent.displayName = 'DialogContentComponent';

export const DialogHeaderComponent = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn('flex flex-col space-y-1.5 text-center pb-4', className)}
      {...props}
    />
  );
});

DialogHeaderComponent.displayName = 'DialogHeaderComponent';

export const DialogTitleComponent = forwardRef<
  HTMLHeadingElement,
  HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => {
  return (
    <DialogTitleC
      ref={ref}
      className={cn('text-lg font-semibold text-text-primary', className)}
      {...props}
    />
  );
});

DialogTitleComponent.displayName = 'DialogTitleComponent';

export const DialogDescriptionComponent = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  return (
    <DialogDescriptionC
      ref={ref}
      className={cn('text-sm text-text-secondary', className)}
      {...props}
    />
  );
});

DialogDescriptionComponent.displayName = 'DialogDescriptionComponent';

export const DialogFooterComponent = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 gap-2 pt-4',
        className
      )}
      {...props}
    />
  );
});

DialogFooterComponent.displayName = 'DialogFooterComponent';