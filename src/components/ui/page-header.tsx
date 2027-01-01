'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';
import { Button } from './button';
import { Breadcrumbs } from './breadcrumbs';
import { BreadcrumbItem } from './breadcrumbs';

export interface PageHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
  backHref?: string;
  variant?: 'default' | 'minimal' | 'with-image';
  image?: string;
  imageAlt?: string;
}

export const PageHeader = forwardRef<HTMLDivElement, PageHeaderProps>(
  ({
    className,
    title,
    description,
    breadcrumbs,
    actions,
    backHref,
    variant = 'default',
    image,
    imageAlt,
    ...props
  }, ref) => {
    if (variant === 'minimal') {
      return (
        <div
          ref={ref}
          className={cn('flex items-center justify-between gap-4 py-4', className)}
          {...props}
        >
          <div>
            {backHref && (
              <a
                href={backHref}
                className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors mb-2"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back
              </a>
            )}
            <h1 className="text-2xl font-bold text-text-primary">{title}</h1>
            {description && <p className="mt-1 text-text-secondary">{description}</p>}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      );
    }

    if (variant === 'with-image' && image) {
      return (
        <div
          ref={ref}
          className={cn('relative overflow-hidden rounded-2xl', className)}
          {...props}
        >
          <div className="absolute inset-0 z-0">
            <img
              src={image}
              alt={imageAlt || ''}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          <div className="relative z-10 p-8 md:p-12 text-text-inverse">
            {breadcrumbs && (
              <Breadcrumbs
                items={breadcrumbs.map((item) => ({
                  ...item,
                  label: item.label,
                }))}
                className="text-text-inverse/80"
              />
            )}
            <h1 className="mt-4 text-3xl md:text-4xl font-bold">{title}</h1>
            {description && <p className="mt-2 text-lg text-text-inverse/80">{description}</p>}
            {actions && <div className="mt-6 flex items-center gap-3">{actions}</div>}
          </div>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn('py-4', className)}
        {...props}
      >
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-4" />}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex-1 min-w-0">
            {backHref && (
              <a
                href={backHref}
                className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors mb-2"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back
              </a>
            )}
            <h1 className="text-2xl font-bold text-text-primary truncate">{title}</h1>
            {description && <p className="mt-1 text-text-secondary">{description}</p>}
          </div>
          {actions && (
            <div className="flex items-center gap-2 shrink-0">
              {actions}
            </div>
          )}
        </div>
      </div>
    );
  }
);

PageHeader.displayName = 'PageHeader';