'use client';

import { HTMLAttributes, forwardRef, useState } from 'react';
import { cn } from '@/lib/utils/cn';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from './button';
import { Dropdown, DropdownTrigger, DropdownContent, DropdownItem, DropdownSeparator } from './dropdown';
import { Menu, X, Sun, Moon, User, LogOut, Settings, Bell, ChevronDown } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
  badge?: string;
  disabled?: boolean;
}

export interface NavigationProps extends HTMLAttributes<HTMLElement> {
  items: NavItem[];
  brand?: {
    label: string;
    href: string;
    icon?: React.ReactNode;
  };
  user?: {
    name: string;
    email: string;
    avatar?: string;
  };
  onLogout?: () => void;
  variant?: 'default' | 'compact';
}

export const Navigation = forwardRef<HTMLElement, NavigationProps>(
  ({
    className,
    items,
    brand,
    user,
    onLogout,
    variant = 'default',
    ...props
  }, ref) => {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
      <nav
        ref={ref}
        className={cn(
          'bg-bg-elevated border-b border-border-primary',
          variant === 'compact' ? 'h-14' : 'h-16',
          className
        )}
        {...props}
      >
        <div className="container h-full flex items-center justify-between gap-4">
          {/* Brand */}
          {brand && (
            <Link
              href={brand.href}
              className="flex items-center gap-2 font-semibold text-lg text-text-primary hover:text-brand-primary transition-colors flex-shrink-0"
              aria-label={brand.label}
            >
              {brand.icon && <span className="h-6 w-6">{brand.icon}</span>}
              <span className="hidden sm:block">{brand.label}</span>
            </Link>
          )}

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  'hover:bg-bg-hover hover:text-text-primary',
                  pathname === item.href
                    ? 'bg-brand-secondary text-brand-primary'
                    : 'text-text-secondary',
                  item.disabled && 'opacity-50 pointer-events-none'
                )}
                aria-current={pathname === item.href ? 'page' : undefined}
              >
                {item.icon && <span className="h-5 w-5">{item.icon}</span>}
                {item.label}
                {item.badge && (
                  <span className="ml-1 px-1.5 py-0.5 text-xs font-medium bg-brand-primary text-text-inverse rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>

          {/* Right side - User menu / Actions */}
          <div className="flex items-center gap-2 ml-auto">
            {user && (
              <Dropdown>
                <DropdownTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative h-10 w-10 rounded-full"
                    aria-label="User menu"
                  >
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt=""
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-brand-secondary flex items-center justify-center">
                        <User className="h-5 w-5 text-brand-primary" />
                      </div>
                    )}
                  </Button>
                </DropdownTrigger>
                <DropdownContent align="end" sideOffset={8}>
                  <div className="px-3 py-2 border-b border-border-primary">
                    <p className="text-sm font-medium text-text-primary truncate">{user.name}</p>
                    <p className="text-xs text-text-tertiary truncate">{user.email}</p>
                  </div>
                  <DropdownItem asChild>
                    <Link href="/dashboard/profile" className="w-full">
                      <Settings className="h-4 w-4 mr-2" />
                      Profile
                    </Link>
                  </DropdownItem>
                  <DropdownItem asChild>
                    <Link href="/dashboard/settings" className="w-full">
                      <Settings className="h-4 w-4 mr-2" />
                      Settings
                    </Link>
                  </DropdownItem>
                  <DropdownSeparator />
                  <DropdownItem
                    onClick={onLogout}
                    className="text-error focus:text-error"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign out
                  </DropdownItem>
                </DropdownContent>
              </Dropdown>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden border-t border-border-primary bg-bg-elevated animate-slide-down">
            <div className="container py-4 space-y-1">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium transition-colors',
                    'hover:bg-bg-hover',
                    pathname === item.href
                      ? 'bg-brand-secondary text-brand-primary'
                      : 'text-text-secondary',
                    item.disabled && 'opacity-50 pointer-events-none'
                  )}
                  aria-current={pathname === item.href ? 'page' : undefined}
                >
                  {item.icon && <span className="h-5 w-5">{item.icon}</span>}
                  {item.label}
                  {item.badge && (
                    <span className="ml-auto px-2 py-0.5 text-xs font-medium bg-brand-primary text-text-inverse rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}
              {user && (
                <div className="pt-4 border-t border-border-primary">
                  <div className="px-3 py-2">
                    <p className="text-sm font-medium text-text-primary">{user.name}</p>
                    <p className="text-xs text-text-tertiary">{user.email}</p>
                  </div>
                  <Link
                    href="/dashboard/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                  >
                    <User className="h-5 w-5" />
                    Profile
                  </Link>
                  <Link
                    href="/dashboard/settings"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                  >
                    <Settings className="h-5 w-5" />
                    Settings
                  </Link>
                  <button
                    onClick={() => { onLogout?.(); setMobileMenuOpen(false); }}
                    className="flex items-center gap-3 w-full px-3 py-3 rounded-lg text-base font-medium text-error hover:bg-bg-hover transition-colors"
                  >
                    <LogOut className="h-5 w-5" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    );
  }
);

Navigation.displayName = 'Navigation';

// Sidebar Navigation for Dashboard
export interface SidebarNavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
  badge?: string;
  children?: SidebarNavItem[];
  disabled?: boolean;
}

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  items: SidebarNavItem[];
  brand?: {
    label: string;
    href: string;
    icon?: React.ReactNode;
  };
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  onCollapseChange?: (collapsed: boolean) => void;
}

export const Sidebar = forwardRef<HTMLElement, SidebarProps>(
  ({
    className,
    items,
    brand,
    collapsible = true,
    defaultCollapsed = false,
    onCollapseChange,
    ...props
  }, ref) => {
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(defaultCollapsed);
    const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

    const toggleCollapse = () => {
      const newCollapsed = !collapsed;
      setCollapsed(newCollapsed);
      onCollapseChange?.(newCollapsed);
    };

    const toggleItem = (href: string) => {
      setExpandedItems((prev) => {
        const next = new Set(prev);
        if (next.has(href)) {
          next.delete(href);
        } else {
          next.add(href);
        }
        return next;
      });
    };

    const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

    const renderItem = (item: SidebarNavItem, depth = 0) => {
      const hasChildren = Boolean(item.children && item.children.length > 0);
      const isExpanded = expandedItems.has(item.href);
      const active = isActive(item.href) || (hasChildren && (item.children || []).some((c) => isActive(c.href)));

      if (hasChildren) {
        return (
          <div key={item.href}>
            <button
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                'hover:bg-bg-hover',
                active ? 'bg-brand-secondary text-brand-primary' : 'text-text-secondary',
                item.disabled && 'opacity-50 pointer-events-none'
              )}
              onClick={() => toggleItem(item.href)}
              aria-expanded={isExpanded}
            >
              {item.icon && <span className={cn('h-5 w-5 flex-shrink-0', collapsed && 'mx-auto')}>{item.icon}</span>}
              {!collapsed && <span className="flex-1 text-left">{item.label}</span>}
              {!collapsed && (
                <svg
                  className={cn('h-4 w-4 transition-transform', isExpanded && 'rotate-180')}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              )}
              {item.badge && !collapsed && (
                <span className="px-1.5 py-0.5 text-xs font-medium bg-brand-primary text-text-inverse rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
            {!collapsed && isExpanded && (
              <div className="mt-1 ml-10 space-y-1 border-l border-border-primary pl-3">
                {item.children!.map((child) => renderItem(child, depth + 1))}
              </div>
            )}
          </div>
        );
      }

      return (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
            'hover:bg-bg-hover',
            active ? 'bg-brand-secondary text-brand-primary' : 'text-text-secondary',
            item.disabled && 'opacity-50 pointer-events-none',
            collapsed && 'justify-center'
          )}
          aria-current={active ? 'page' : undefined}
          title={collapsed ? item.label : undefined}
        >
          {item.icon && <span className="h-5 w-5 flex-shrink-0">{item.icon}</span>}
          {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
          {item.badge && !collapsed && (
            <span className="px-1.5 py-0.5 text-xs font-medium bg-brand-primary text-text-inverse rounded-full">
              {item.badge}
            </span>
          )}
        </Link>
      );
    };

    return (
      <aside
        ref={ref}
        className={cn(
          'fixed inset-y-0 left-0 z-[var(--z-fixed)] bg-bg-elevated border-r border-border-primary transition-all duration-300',
          'flex flex-col h-full',
          collapsed ? 'w-16' : 'w-64',
          className
        )}
        {...props}
      >
        {/* Brand */}
        <div className={cn('h-16 flex items-center justify-center border-b border-border-primary px-3 flex-shrink-0', collapsed && 'justify-center')}>
          {brand && (
            <Link
              href={brand.href}
              className={cn('flex items-center gap-2 font-semibold text-lg text-text-primary', collapsed && 'justify-center')}
              aria-label={brand.label}
            >
              {brand.icon && <span className="h-7 w-7 flex-shrink-0">{brand.icon}</span>}
              {!collapsed && <span className="truncate">{brand.label}</span>}
            </Link>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1 min-h-0" aria-label="Main navigation">
          {items.map((item) => renderItem(item))}
        </nav>

        {/* Footer - Collapse toggle */}
        {collapsible && (
          <div className="p-3 border-t border-border-primary flex-shrink-0">
            <button
              onClick={toggleCollapse}
              className={cn(
                'w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                'hover:bg-bg-hover text-text-secondary',
                collapsed && 'justify-center'
              )}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <svg
                className={cn('h-5 w-5 transition-transform flex-shrink-0', collapsed && 'rotate-180')}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              </svg>
              {!collapsed && <span className="truncate">Collapse</span>}
            </button>
          </div>
        )}
      </aside>
    );
  }
);

Sidebar.displayName = 'Sidebar';