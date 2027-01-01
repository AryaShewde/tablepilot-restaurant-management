'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';

export interface SpinnerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'inverse' | 'brand';
}

const spinnerStyles = {
  base: 'animate-spin rounded-full border-2 border-current border-t-transparent',
  sizes: {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
    xl: 'h-12 w-12',
  },
  colors: {
    primary: 'text-text-tertiary',
    inverse: 'text-text-inverse',
    brand: 'text-brand-primary',
  },
};

export const Spinner = forwardRef<HTMLDivElement, SpinnerProps>(
  ({ className, size = 'md', color = 'primary', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          spinnerStyles.base,
          spinnerStyles.sizes[size],
          spinnerStyles.colors[color],
          className
        )}
        role="status"
        aria-label="Loading"
        {...props}
      >
        <span className="sr-only">Loading...</span>
      </div>
    );
  }
);

Spinner.displayName = 'Spinner';

export interface LoadingOverlayProps extends HTMLAttributes<HTMLDivElement> {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const LoadingOverlay = forwardRef<HTMLDivElement, LoadingOverlayProps>(
  ({ className, message, size = 'md', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'fixed inset-0 z-[var(--z-modal-backdrop)] flex items-center justify-center bg-bg-primary/80 backdrop-blur-sm',
          className
        )}
        {...props}
      >
        <div className="flex flex-col items-center gap-4 p-6 bg-bg-elevated rounded-xl border border-border-primary shadow-lg">
          <Spinner size={size} color="brand" />
          {message && <p className="text-text-secondary text-center">{message}</p>}
        </div>
      </div>
    );
  }
);

LoadingOverlay.displayName = 'LoadingOverlay';

export interface LoadingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  children: React.ReactNode;
}

export const LoadingButton = forwardRef<HTMLButtonElement, LoadingButtonProps>(
  ({ className, loading, children, disabled, ...props }, ref) => {
    const isDisabled = disabled || loading;
    return (
      <button
        ref={ref}
        className={cn('inline-flex items-center justify-center', className)}
        disabled={isDisabled}
        {...props}
      >
        {loading && <Spinner size="sm" color="inverse" className="mr-2" />}
        {children}
      </button>
    );
  }
);

LoadingButton.displayName = 'LoadingButton';