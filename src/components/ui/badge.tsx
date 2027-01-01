'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'brand' | 'neutral';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
}

const badgeStyles = {
  base: 'inline-flex items-center gap-1.5 font-medium rounded-full',
  variants: {
    default: 'bg-bg-tertiary text-text-secondary',
    success: 'bg-success/10 text-success',
    warning: 'bg-warning/10 text-warning',
    error: 'bg-error/10 text-error',
    info: 'bg-info/10 text-info',
    brand: 'bg-brand-secondary text-brand-text',
    neutral: 'bg-neutral-200 dark:bg-neutral-800 text-text-secondary',
  },
  sizes: {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base',
  },
  dot: 'w-1.5 h-1.5 rounded-full',
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', dot, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          badgeStyles.base,
          badgeStyles.variants[variant],
          badgeStyles.sizes[size],
          className
        )}
        {...props}
      >
        {dot && <span className={cn(badgeStyles.dot, `bg-${variant === 'default' ? 'text-tertiary' : variant === 'neutral' ? 'text-tertiary' : variant === 'brand' ? 'brand-primary' : variant}`)} />}
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';