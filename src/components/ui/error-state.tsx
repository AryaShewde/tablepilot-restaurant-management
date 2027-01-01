'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';
import { Button } from './button';
import { RefreshCw, AlertTriangle, WifiOff, Server } from 'lucide-react';

export interface ErrorStateProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  variant?: 'default' | 'network' | 'server' | 'not-found' | 'permission';
  action?: React.ReactNode;
  onRetry?: () => void;
  size?: 'sm' | 'md' | 'lg';
}

const errorStateStyles = {
  base: 'flex flex-col items-center justify-center text-center p-8',
  sizes: {
    sm: 'py-6',
    md: 'py-12',
    lg: 'py-16',
  },
  iconSizes: {
    sm: 'h-10 w-10',
    md: 'h-16 w-16',
    lg: 'h-24 w-24',
  },
};

const variantConfig = {
  default: {
    title: 'Something went wrong',
    description: 'An unexpected error occurred. Please try again.',
    icon: AlertTriangle,
    iconColor: 'text-warning',
  },
  network: {
    title: 'Connection lost',
    description: 'Please check your internet connection and try again.',
    icon: WifiOff,
    iconColor: 'text-error',
  },
  server: {
    title: 'Server error',
    description: 'Our servers are having trouble. Please try again in a moment.',
    icon: Server,
    iconColor: 'text-error',
  },
  'not-found': {
    title: 'Page not found',
    description: 'The page you\'re looking for doesn\'t exist or has been moved.',
    icon: AlertTriangle,
    iconColor: 'text-text-tertiary',
  },
  permission: {
    title: 'Access denied',
    description: 'You don\'t have permission to view this page.',
    icon: AlertTriangle,
    iconColor: 'text-warning',
  },
};

export const ErrorState = forwardRef<HTMLDivElement, ErrorStateProps>(
  ({
    className,
    title,
    description,
    variant = 'default',
    action,
    onRetry,
    size = 'md',
    ...props
  }, ref) => {
    const config = variantConfig[variant];

    return (
      <div
        ref={ref}
        className={cn(
          errorStateStyles.base,
          errorStateStyles.sizes[size],
          className
        )}
        {...props}
      >
        <div
          className={cn(
            'mb-4 text-current',
            errorStateStyles.iconSizes[size],
            config.iconColor
          )}
          aria-hidden="true"
        >
          <config.icon />
        </div>
        <h3 className={cn('font-semibold', size === 'sm' ? 'text-base' : size === 'md' ? 'text-lg' : 'text-xl')}>
          {title || config.title}
        </h3>
        <p className={cn('mt-2 max-w-sm text-text-secondary', size === 'sm' ? 'text-sm' : 'text-base')}>
          {description || config.description}
        </p>
        {action && (
          <div className={cn('mt-6', size === 'sm' ? 'text-sm' : '')}>
            {action}
          </div>
        )}
        {onRetry && !action && (
          <Button
            variant="primary"
            size={size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'md'}
            onClick={onRetry}
            className="mt-6"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
        )}
      </div>
    );
  }
);

ErrorState.displayName = 'ErrorState';