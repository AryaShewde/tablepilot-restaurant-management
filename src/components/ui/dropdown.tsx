'use client';

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuRadioGroup,
} from '@radix-ui/react-dropdown-menu';
import { forwardRef, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';
import { Button } from './button';
import { Check, ChevronRight, Circle } from 'lucide-react';

const DropdownMenuRoot = DropdownMenu;
const DropdownMenuTriggerC = DropdownMenuTrigger;
const DropdownMenuContentC = DropdownMenuContent;
const DropdownMenuItemC = DropdownMenuItem;
const DropdownMenuCheckboxItemC = DropdownMenuCheckboxItem;
const DropdownMenuRadioItemC = DropdownMenuRadioItem;
const DropdownMenuLabelC = DropdownMenuLabel;
const DropdownMenuSeparatorC = DropdownMenuSeparator;
const DropdownMenuGroupC = DropdownMenuGroup;
const DropdownMenuPortalC = DropdownMenuPortal;
const DropdownMenuSubC = DropdownMenuSub;
const DropdownMenuSubTriggerC = DropdownMenuSubTrigger;
const DropdownMenuSubContentC = DropdownMenuSubContent;
const DropdownMenuRadioGroupC = DropdownMenuRadioGroup;

export interface DropdownProps {
  children: ReactNode;
}

export const Dropdown = ({ children }: DropdownProps) => {
  return <DropdownMenuRoot>{children}</DropdownMenuRoot>;
};

export const DropdownTrigger = forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof DropdownMenuTriggerC>
>(({ className, asChild = false, children, ...props }, ref) => {
  if (asChild) {
    return (
      <DropdownMenuTriggerC ref={ref} asChild className={cn(className)} {...props}>
        {children}
      </DropdownMenuTriggerC>
    );
  }

  return (
    <DropdownMenuTriggerC asChild>
      <Button ref={ref} className={cn(className)} {...props}>
        {children}
      </Button>
    </DropdownMenuTriggerC>
  );
});

DropdownTrigger.displayName = 'DropdownTrigger';

export const DropdownContent = forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DropdownMenuContentC> & { align?: 'start' | 'center' | 'end'; sideOffset?: number }
>(({ className, align = 'end', sideOffset = 4, ...props }, ref) => {
  return (
    <DropdownMenuPortalC>
      <DropdownMenuContentC
        ref={ref}
        className={cn(
          'z-[var(--z-dropdown)] min-w-[8rem] bg-bg-elevated rounded-lg border border-border-primary shadow-lg',
          'data-[state=open]:animate-in data-[state=closed]:animate-out',
          'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
          'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
          'data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2',
          'data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
          className
        )}
        align={align}
        sideOffset={sideOffset}
        {...props}
      />
    </DropdownMenuPortalC>
  );
});

DropdownContent.displayName = 'DropdownContent';

export const DropdownItem = forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DropdownMenuItemC> & { inset?: boolean; shortcut?: string }
>(({ className, inset, shortcut, children, ...props }, ref) => {
  return (
    <DropdownMenuItemC
      ref={ref}
      className={cn(
        'relative flex cursor-default select-none items-center rounded-sm px-3 py-1.5 text-sm text-text-primary',
        'outline-none focus:bg-bg-hover focus:text-text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        inset && 'pl-8',
        className
      )}
      {...props}
    >
      {children}
      {shortcut && (
        <span className="ml-auto text-xs text-text-tertiary">
          {shortcut}
        </span>
      )}
    </DropdownMenuItemC>
  );
});

DropdownItem.displayName = 'DropdownItem';

export const DropdownCheckboxItem = forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DropdownMenuCheckboxItemC>
>(({ className, children, checked, ...props }, ref) => {
  return (
    <DropdownMenuCheckboxItemC
      ref={ref}
      className={cn(
        'relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-3 text-sm text-text-primary',
        'outline-none focus:bg-bg-hover focus:text-text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className
      )}
      checked={checked}
      {...props}
    >
      <span className="absolute left-3 flex h-3.5 w-3.5 items-center justify-center">
        <DropdownMenuItemIndicator>
          <Check className="h-3.5 w-3.5 text-brand-primary" />
        </DropdownMenuItemIndicator>
      </span>
      {children}
    </DropdownMenuCheckboxItemC>
  );
});

DropdownCheckboxItem.displayName = 'DropdownCheckboxItem';

export const DropdownRadioItem = forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DropdownMenuRadioItemC>
>(({ className, children, ...props }, ref) => {
  return (
    <DropdownMenuRadioItemC
      ref={ref}
      className={cn(
        'relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-3 text-sm text-text-primary',
        'outline-none focus:bg-bg-hover focus:text-text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className
      )}
      {...props}
    >
      <span className="absolute left-3 flex h-3.5 w-3.5 items-center justify-center">
        <DropdownMenuItemIndicator>
          <Circle className="h-2 w-2 fill-brand-primary" />
        </DropdownMenuItemIndicator>
      </span>
      {children}
    </DropdownMenuRadioItemC>
  );
});

DropdownRadioItem.displayName = 'DropdownRadioItem';

export const DropdownRadioGroup = forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DropdownMenuRadioGroupC>
>(({ className, ...props }, ref) => {
  return (
    <DropdownMenuRadioGroupC ref={ref} className={cn(className)} {...props} />
  );
});

DropdownRadioGroup.displayName = 'DropdownRadioGroup';

export const DropdownLabel = forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DropdownMenuLabelC> & { inset?: boolean }
>(({ className, inset, ...props }, ref) => {
  return (
    <DropdownMenuLabelC
      ref={ref}
      className={cn('px-3 py-1.5 text-sm font-semibold text-text-tertiary', inset && 'pl-8', className)}
      {...props}
    />
  );
});

DropdownLabel.displayName = 'DropdownLabel';

export const DropdownSeparator = forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DropdownMenuSeparatorC>
>(({ className, ...props }, ref) => {
  return (
    <DropdownMenuSeparatorC
      ref={ref}
      className={cn('-mx-1 my-1 h-px bg-border-primary', className)}
      {...props}
    />
  );
});

DropdownSeparator.displayName = 'DropdownSeparator';

export const DropdownGroup = forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DropdownMenuGroupC>
>(({ className, ...props }, ref) => {
  return (
    <DropdownMenuGroupC ref={ref} className={cn(className)} {...props} />
  );
});

DropdownGroup.displayName = 'DropdownGroup';

export const DropdownSub = ({ children }: { children: ReactNode }) => {
  return <DropdownMenuSubC>{children}</DropdownMenuSubC>;
};

export const DropdownSubTrigger = forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DropdownMenuSubTriggerC> & { inset?: boolean }
>(({ className, inset, children, ...props }, ref) => {
  return (
    <DropdownMenuSubTriggerC
      ref={ref}
      className={cn(
        'relative flex cursor-default select-none items-center rounded-sm px-3 py-1.5 text-sm text-text-primary',
        'outline-none focus:bg-bg-hover focus:text-text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        inset && 'pl-8',
        className
      )}
      {...props}
    >
      {children}
      <ChevronRight className="ml-auto h-4 w-4 text-text-tertiary" />
    </DropdownMenuSubTriggerC>
  );
});

DropdownSubTrigger.displayName = 'DropdownSubTrigger';

export const DropdownSubContent = forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DropdownMenuSubContentC>
>(({ className, ...props }, ref) => {
  return (
    <DropdownMenuSubContentC
      ref={ref}
      className={cn(
        'z-[var(--z-dropdown)] min-w-[8rem] bg-bg-elevated rounded-lg border border-border-primary shadow-lg',
        'data-[state=open]:animate-in data-[state=closed]:animate-out',
        'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
        'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
        className
      )}
      {...props}
    />
  );
});

DropdownSubContent.displayName = 'DropdownSubContent';

function DropdownMenuItemIndicator({ children }: { children: ReactNode }) {
  return <span className="flex items-center justify-center">{children}</span>;
}