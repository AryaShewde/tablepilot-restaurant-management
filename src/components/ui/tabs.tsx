'use client';

import {
  Tabs as TabsPrimitive,
  TabsList,
  TabsTrigger,
  TabsContent,
} from '@radix-ui/react-tabs';
import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

const TabsRoot = TabsPrimitive;
const TabsListC = TabsList;
const TabsTriggerC = TabsTrigger;
const TabsContentC = TabsContent;

export interface TabsProps {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
  children: React.ReactNode;
}

export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  ({ className, children, defaultValue, value, onValueChange, orientation, ...props }, ref) => {
    return (
      <TabsRoot
        ref={ref}
        className={cn(className)}
        defaultValue={defaultValue}
        value={value}
        onValueChange={onValueChange}
        orientation={orientation}
        {...props}
      >
        {children}
      </TabsRoot>
    );
  }
);

Tabs.displayName = 'Tabs';

export const TabsListComponent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <TabsListC
        ref={ref}
        className={cn(
          'inline-flex h-10 items-center justify-center rounded-lg bg-bg-tertiary p-1 text-text-secondary',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary',
          className
        )}
        {...props}
      />
    );
  }
);

TabsListComponent.displayName = 'TabsListComponent';

export const TabsTriggerComponent = forwardRef<HTMLButtonElement, HTMLAttributes<HTMLButtonElement> & { disabled?: boolean; value: string }>(
  ({ className, disabled, value, ...props }, ref) => {
    return (
      <TabsTriggerC
        ref={ref}
        value={value}
        className={cn(
          'inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-all',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2',
          'data-[state=active]:bg-bg-elevated data-[state=active]:text-text-primary data-[state=active]:shadow-sm',
          'data-[state=inactive]:hover:bg-bg-hover data-[state=inactive]:hover:text-text-primary',
          disabled && 'pointer-events-none opacity-50',
          className
        )}
        disabled={disabled}
        {...props}
      />
    );
  }
);

TabsTriggerComponent.displayName = 'TabsTriggerComponent';

export const TabsContentComponent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement> & { value: string }>(
  ({ className, value, ...props }, ref) => {
    return (
      <TabsContentC
        ref={ref}
        value={value}
        className={cn(
          'mt-2 ring-offset-bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary',
          'data-[state=active]:animate-in data-[state=inactive]:animate-out',
          'data-[state=inactive]:fade-out-0 data-[state=active]:fade-in-0',
          className
        )}
        {...props}
      />
    );
  }
);

TabsContentComponent.displayName = 'TabsContentComponent';