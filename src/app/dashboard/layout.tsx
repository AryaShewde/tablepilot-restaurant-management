'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sidebar, Navigation, type SidebarNavItem, type NavItem } from '@/components/ui/navigation';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import {
  LayoutDashboard,
  ShoppingCart,
  Utensils,
  Calendar,
  Users,
  Package,
  Tag,
  UserCog,
  CreditCard,
  Truck,
  BarChart3,
  Settings,
  Menu,
  X,
  Bell,
  LogOut,
  User,
} from 'lucide-react';

const sidebarItems: SidebarNavItem[] = [
  { label: 'Overview', href: '/dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },
  { label: 'Orders', href: '/dashboard/orders', icon: <ShoppingCart className="h-5 w-5" /> },
  { label: 'Menu', href: '/dashboard/menu', icon: <Utensils className="h-5 w-5" /> },
  { label: 'Reservations', href: '/dashboard/reservations', icon: <Calendar className="h-5 w-5" /> },
  { label: 'Customers', href: '/dashboard/customers', icon: <Users className="h-5 w-5" /> },
  { label: 'Inventory', href: '/dashboard/inventory', icon: <Package className="h-5 w-5" /> },
  { label: 'Coupons', href: '/dashboard/coupons', icon: <Tag className="h-5 w-5" /> },
  { label: 'Staff', href: '/dashboard/staff', icon: <UserCog className="h-5 w-5" /> },
  { label: 'POS', href: '/pos', icon: <CreditCard className="h-5 w-5" /> },
  { label: 'Delivery', href: '/delivery', icon: <Truck className="h-5 w-5" /> },
  { label: 'Reports', href: '/dashboard/reports', icon: <BarChart3 className="h-5 w-5" /> },
  { label: 'Settings', href: '/dashboard/settings', icon: <Settings className="h-5 w-5" /> },
];

const topNavItems: NavItem[] = [];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Apply sidebar collapsed state to document for CSS transitions
  useEffect(() => {
    document.documentElement.style.setProperty('--sidebar-width', sidebarCollapsed ? '4rem' : '16rem');
  }, [sidebarCollapsed]);

  const user = {
    name: 'Restaurant Owner',
    email: 'owner@tablepilot.com',
  };

  return (
    <div className="flex h-full min-h-screen">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      {/* Sidebar */}
      <Sidebar
        items={sidebarItems}
        brand={{
          label: 'TablePilot',
          href: '/dashboard',
          icon: (
            <svg className="h-7 w-7 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          ),
        }}
        collapsible
        defaultCollapsed={sidebarCollapsed}
        onCollapseChange={setSidebarCollapsed}
        className={sidebarCollapsed ? 'w-16' : 'w-64'}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 transition-all duration-300" style={{ marginLeft: sidebarCollapsed ? '4rem' : '16rem' }}>
        {/* Top Navigation */}
        <header className="sticky top-0 z-[var(--z-sticky)] h-16 bg-bg-elevated/80 backdrop-blur-sm border-b border-border-primary flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            {/* Mobile sidebar toggle */}
            <button
              className="lg:hidden p-2 rounded-lg text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu className="h-6 w-6" />
            </button>

            {/* Page title from breadcrumbs would go here */}
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold text-text-primary">
                {getPageTitle(pathname)}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Notifications */}
            <button
              className="relative p-2 rounded-lg text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-error text-text-inverse text-[10px] font-medium flex items-center justify-center">
                3
              </span>
            </button>

            {/* User Menu */}
            <Navigation
              items={topNavItems}
              user={user}
              onLogout={() => {}}
              variant="compact"
            />
          </div>
        </header>

        {/* Mobile Sidebar Overlay */}
        {mobileSidebarOpen && (
          <div
            className="lg:hidden fixed inset-0 z-[var(--z-modal-backdrop)] bg-black/50"
            onClick={() => setMobileSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {mobileSidebarOpen && (
          <aside className="lg:hidden fixed inset-y-0 left-0 z-[var(--z-modal)] w-64 bg-bg-elevated border-r border-border-primary flex flex-col animate-slide-in">
            <div className="h-16 flex items-center justify-between px-4 border-b border-border-primary">
              <Link
                      href="/dashboard"
                      className="flex items-center gap-2 font-semibold text-lg text-text-primary"
                    >
                      <svg className="h-7 w-7 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                      </svg>
                      <span>TablePilot</span>
                    </Link>
                    <button
                      onClick={() => setMobileSidebarOpen(false)}
                      className="p-2 rounded-lg text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                      aria-label="Close navigation"
                    >
                      <X className="h-6 w-6" />
                    </button>
                  </div>
                  <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="Main navigation">
                    {sidebarItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileSidebarOpen(false)}
                        className={`flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                          pathname === item.href
                            ? 'bg-brand-secondary text-brand-primary'
                            : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary'
                        }`}
                        aria-current={pathname === item.href ? 'page' : undefined}
                      >
                        {item.icon && <span className="h-5 w-5">{item.icon}</span>}
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                  <div className="p-3 border-t border-border-primary">
                    <div className="px-3 py-2 mb-3">
                      <p className="text-sm font-medium text-text-primary">{user.name}</p>
                      <p className="text-xs text-text-tertiary">{user.email}</p>
                    </div>
                    <Link
                      href="/dashboard/profile"
                      onClick={() => setMobileSidebarOpen(false)}
                      className="flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                    >
                      <User className="h-5 w-5" />
                      Profile
                    </Link>
                    <button
                      onClick={() => setMobileSidebarOpen(false)}
                      className="flex items-center gap-3 w-full px-3 py-3 rounded-lg text-base font-medium text-error hover:bg-bg-hover transition-colors mt-2"
                    >
                      <LogOut className="h-5 w-5" />
                      Sign out
                    </button>
                  </div>
                </aside>
              )}

              {/* Main Content Area */}
              <main id="main-content" className="flex-1 p-6 md:p-8 lg:p-10" role="main">
                {children}
              </main>
            </div>
          </div>
  );
}

function getPageTitle(pathname: string): string {
  const titles: Record<string, string> = {
    '/dashboard': 'Overview',
    '/dashboard/orders': 'Orders',
    '/dashboard/menu': 'Menu',
    '/dashboard/reservations': 'Reservations',
    '/dashboard/customers': 'Customers',
    '/dashboard/inventory': 'Inventory',
    '/dashboard/coupons': 'Coupons',
    '/dashboard/staff': 'Staff',
    '/dashboard/reports': 'Reports',
    '/dashboard/settings': 'Settings',
    '/dashboard/profile': 'Profile',
  };

  // Match exact or prefix
  for (const [path, title] of Object.entries(titles)) {
    if (pathname === path || pathname.startsWith(path + '/')) {
      return title;
    }
  }

  return 'Dashboard';
}