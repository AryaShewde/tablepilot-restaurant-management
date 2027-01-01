'use client';

import {
  Tooltip as TooltipPrimitive,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from '@radix-ui/react-tooltip';
import { forwardRef, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

const TooltipProviderC = TooltipProvider;
const TooltipTriggerC = TooltipTrigger;
const TooltipContentC = TooltipContent;

export interface TooltipProps {
  children: ReactNode;
  content: ReactNode;
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
  sideOffset?: number;
  delayDuration?: number;
  skipDelayDuration?: number;
}

export function Tooltip({
  children,
  content,
  side = 'top',
  align = 'center',
  sideOffset = 4,
  delayDuration = 300,
  skipDelayDuration = 100,
}: TooltipProps) {
  return (
    <TooltipProviderC delayDuration={delayDuration} skipDelayDuration={skipDelayDuration}>
      <TooltipTriggerC asChild>
        {children}
      </TooltipTriggerC>
      <TooltipContentC
        side={side}
        align={align}
        sideOffset={sideOffset}
        className={cn(
          'z-[var(--z-tooltip)] bg-bg-elevated text-text-primary text-sm px-3 py-1.5 rounded-md shadow-lg border border-border-primary',
          'data-[state=delayed-open]:animate-in data-[state=closed]:animate-out',
          'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
          'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
          'data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2',
          'data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
        )}
      >
        {content}
      </TooltipContentC>
    </TooltipProviderC>
  );
}

export interface TooltipTriggerProps extends HTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
}

export const TooltipTriggerComponent = forwardRef<HTMLButtonElement, TooltipTriggerProps>(
  ({ className, asChild = false, children, ...props }, ref) => {
    if (asChild) {
      return <TooltipTriggerC asChild ref={ref} {...props}>{children}</TooltipTriggerC>;
    }
    return <TooltipTriggerC ref={ref} className={cn(className)} {...props}>{children}</TooltipTriggerC>;
  }
);

TooltipTriggerComponent.displayName = 'TooltipTriggerComponent';