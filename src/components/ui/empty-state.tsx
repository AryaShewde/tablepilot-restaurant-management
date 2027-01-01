'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';
import { Button } from './button';

export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  variant?: 'default' | 'error' | 'success';
  size?: 'sm' | 'md' | 'lg';
}

const emptyStateStyles = {
  base: 'flex flex-col items-center justify-center text-center p-8',
  sizes: {
    sm: 'py-6',
    md: 'py-12',
    lg: 'py-16',
  },
  variants: {
    default: 'text-text-secondary',
    error: 'text-error',
    success: 'text-success',
  },
  iconSizes: {
    sm: 'h-10 w-10',
    md: 'h-16 w-16',
    lg: 'h-24 w-24',
  },
};

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  ({
    className,
    title,
    description,
    icon,
    action,
    variant = 'default',
    size = 'md',
    ...props
  }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          emptyStateStyles.base,
          emptyStateStyles.sizes[size],
          emptyStateStyles.variants[variant],
          className
        )}
        {...props}
      >
        {icon && (
          <div
            className={cn(
              'mb-4 text-current',
              emptyStateStyles.iconSizes[size]
            )}
            aria-hidden="true"
          >
            {icon}
          </div>
        )}
        <h3 className={cn('font-semibold', size === 'sm' ? 'text-base' : size === 'md' ? 'text-lg' : 'text-xl')}>
          {title}
        </h3>
        {description && (
          <p className={cn('mt-2 max-w-sm', size === 'sm' ? 'text-sm' : 'text-base')}>
            {description}
          </p>
        )}
        {action && (
          <div className={cn('mt-6', size === 'sm' ? 'text-sm' : '')}>
            {action}
          </div>
        )}
      </div>
    );
  }
);

EmptyState.displayName = 'EmptyState';

// Pre-built empty state icons as individual components for better tree-shaking and SSR compatibility
export function EmptyStateNoDataIcon() {
  return (
    <svg className="h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );
}

export function EmptyStateNoOrdersIcon() {
  return (
    <svg className="h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a2 2 0 00-2-2H6a2 2 0 00-2 2v7m10-7v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5" />
    </svg>
  );
}

export function EmptyStateNoReservationsIcon() {
  return (
    <svg className="h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

export function EmptyStateNoMenuItemsIcon() {
  return (
    <svg className="h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  );
}

export function EmptyStateNoCustomersIcon() {
  return (
    <svg className="h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}

export function EmptyStateNoInventoryIcon() {
  return (
    <svg className="h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  );
}

export function EmptyStateSearchNoResultsIcon() {
  return (
    <svg className="h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

export function EmptyStateOfflineIcon() {
  return (
    <svg className="h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 018 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );
}

// Backward compatibility object
export const EmptyStateIcons = {
  NoData: EmptyStateNoDataIcon,
  NoOrders: EmptyStateNoOrdersIcon,
  NoReservations: EmptyStateNoReservationsIcon,
  NoMenuItems: EmptyStateNoMenuItemsIcon,
  NoCustomers: EmptyStateNoCustomersIcon,
  NoInventory: EmptyStateNoInventoryIcon,
  SearchNoResults: EmptyStateSearchNoResultsIcon,
  Offline: EmptyStateOfflineIcon,
};