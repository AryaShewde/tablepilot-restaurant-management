'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from './table';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular' | 'card' | 'table-row';
  width?: string | number;
  height?: string | number;
  lines?: number;
}

const skeletonStyles = {
  base: 'relative overflow-hidden bg-bg-tertiary rounded',
  variants: {
    text: 'h-4',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
    card: 'rounded-xl',
    'table-row': 'rounded-none',
  },
  animation: 'animate-pulse',
};

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant = 'text', width, height, lines = 1, ...props }, ref) => {
    if (lines > 1) {
      return (
        <div
          ref={ref}
          className={cn('space-y-2', className)}
          {...props}
        >
          {Array.from({ length: lines }).map((_, i) => (
            <Skeleton
              key={i}
              variant={variant}
              width={i === lines - 1 ? (typeof width === 'number' ? width * 0.6 : '60%') : width}
              height={height}
            />
          ))}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn(
          skeletonStyles.base,
          skeletonStyles.variants[variant],
          skeletonStyles.animation,
          className
        )}
        style={{ width, height }}
        aria-hidden="true"
        {...props}
      />
    );
  }
);

Skeleton.displayName = 'Skeleton';

export interface SkeletonTextProps extends HTMLAttributes<HTMLDivElement> {
  lines?: number;
  width?: string | number;
}

export const SkeletonText = forwardRef<HTMLDivElement, SkeletonTextProps>(
  ({ className, lines = 3, width, ...props }, ref) => {
    return (
      <div ref={ref} className={cn('space-y-2', className)} {...props}>
        {Array.from({ length: lines }).map((_, i) => (
          <Skeleton
            key={i}
            variant="text"
            width={i === lines - 1 ? (typeof width === 'number' ? width * 0.6 : '60%') : width}
          />
        ))}
      </div>
    );
  }
);

SkeletonText.displayName = 'SkeletonText';

export interface SkeletonCardProps extends HTMLAttributes<HTMLDivElement> {
  hasImage?: boolean;
  lines?: number;
}

export const SkeletonCard = forwardRef<HTMLDivElement, SkeletonCardProps>(
  ({ className, hasImage = true, lines = 3, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('bg-bg-elevated border border-border-primary rounded-xl overflow-hidden', className)}
        {...props}
      >
        {hasImage && (
          <Skeleton variant="rectangular" className="h-48 w-full" />
        )}
        <div className="p-6 space-y-3">
          <Skeleton variant="text" width="40%" />
          <SkeletonText lines={lines} />
        </div>
      </div>
    );
  }
);

SkeletonCard.displayName = 'SkeletonCard';

export interface SkeletonTableProps extends HTMLAttributes<HTMLDivElement> {
  columns?: number;
  rows?: number;
}

export const SkeletonTable = forwardRef<HTMLDivElement, SkeletonTableProps>(
  ({ className, columns = 5, rows = 5, ...props }, ref) => {
    return (
      <div ref={ref} className={cn('overflow-hidden', className)} {...props}>
        <Table>
          <TableHeader>
            <TableRow>
              {Array.from({ length: columns }).map((_, i) => (
                <TableHead key={i}>
                  <Skeleton variant="text" width="80%" />
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: rows }).map((_, rowIndex) => (
              <TableRow key={rowIndex}>
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <TableCell key={colIndex}>
                    <Skeleton variant="text" width="90%" />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }
);

SkeletonTable.displayName = 'SkeletonTable';

// Table components are imported from ./table in the main index