'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Sidebar, type SidebarNavItem } from '@/components/ui/navigation';
import { Truck, Package, MapPin, User, Settings, LogOut, Bell, Menu, X, ChevronRight } from 'lucide-react';

const deliveryNavItems: SidebarNavItem[] = [
  { label: 'Active Orders', href: '/delivery', icon: <Package className="h-5 w-5" /> },
  { label: 'History', href: '/delivery/history', icon: <Truck className="h-5 w-5" /> },
  { label: 'Earnings', href: '/delivery/earnings', icon: <MapPin className="h-5 w-5" /> },
];

const mobileBottomNavItems = [
  { label: 'Active Orders', href: '/delivery', icon: <Package className="h-5 w-5" /> },
  { label: 'History', href: '/delivery/history', icon: <Truck className="h-5 w-5" /> },
  { label: 'Earnings', href: '/delivery/earnings', icon: <MapPin className="h-5 w-5" /> },
];

export default function DeliveryLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [bottomSheetOpen, setBottomSheetOpen] = useState(false);

  // Apply sidebar collapsed state to document for CSS transitions
  useEffect(() => {
    document.documentElement.style.setProperty('--delivery-sidebar-width', sidebarCollapsed ? '4rem' : '16rem');
  }, [sidebarCollapsed]);

  const user = {
    name: 'Delivery Partner',
    email: 'delivery@tablepilot.com',
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary antialiased">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="flex h-full">
        {/* Sidebar - Desktop */}
        <Sidebar
          items={deliveryNavItems}
          brand={{
            label: 'Delivery',
            href: '/delivery',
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
          <header className="sticky top-0 z-[var(--z-sticky)] h-14 bg-bg-elevated/95 backdrop-blur-sm border-b border-border-primary flex items-center justify-between px-4 lg:px-6">
            <div className="flex items-center gap-3">
              {/* Mobile sidebar toggle */}
              <button
                className="lg:hidden p-2 rounded-lg text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                onClick={() => setMobileSidebarOpen(true)}
                aria-label="Open navigation"
                aria-expanded={mobileSidebarOpen}
              >
                <Menu className="h-6 w-6" />
              </button>

              {/* Page title */}
              <div className="hidden sm:block">
                <h1 className="text-lg font-semibold text-text-primary">
                  {getPageTitle(pathname)}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                className="relative p-2 rounded-lg text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors lg:hidden"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-error text-text-inverse text-[10px] font-medium flex items-center justify-center">
                  1
                </span>
              </button>
              <div className="hidden lg:flex items-center gap-2">
                <button
                  className="relative p-2 rounded-lg text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                  aria-label="Notifications"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-error text-text-inverse text-[10px] font-medium flex items-center justify-center">
                    1
                  </span>
                </button>
                <div className="w-px h-6 bg-border-primary mx-1" />
                <div className="relative">
                  <button
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                    aria-label="User menu"
                    onClick={() => setBottomSheetOpen(true)}
                  >
                    <div className="h-8 w-8 rounded-full bg-brand-secondary flex items-center justify-center">
                      <User className="h-4 w-4 text-brand-primary" />
                    </div>
                    <span className="hidden sm:block truncate max-w-[100px]">{user.name}</span>
                    <ChevronRight className="h-4 w-4 text-text-tertiary" />
                  </button>
                </div>
              </div>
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
              <div className="h-14 flex items-center justify-between px-4 border-b border-border-primary">
                <Link
                  href="/delivery"
                  className="flex items-center gap-2 font-semibold text-lg text-text-primary"
                >
                  <svg className="h-7 w-7 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                  <span>Delivery</span>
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
                {deliveryNavItems.map((item) => (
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
                  href="/delivery/profile"
                  onClick={() => setMobileSidebarOpen(false)}
                  className="flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                >
                  <User className="h-5 w-5" />
                  Profile
                </Link>
                <Link
                  href="/delivery/settings"
                  onClick={() => setMobileSidebarOpen(false)}
                  className="flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                >
                  <Settings className="h-5 w-5" />
                  Settings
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
          <main id="main-content" className="flex-1 overflow-auto p-4 lg:p-6 pb-20 lg:pb-6" role="main">
            {children}
          </main>
        </div>
      </div>

      {/* Bottom Navigation - Mobile only (for quick access on small screens) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-14 bg-bg-elevated/95 backdrop-blur-sm border-t border-border-primary flex items-center justify-around z-[var(--z-fixed)]" aria-label="Bottom navigation">
        {mobileBottomNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
              pathname === item.href
                ? 'text-brand-primary'
                : 'text-text-secondary'
            }`}
            aria-current={pathname === item.href ? 'page' : undefined}
          >
            <span className="h-5 w-5">{item.icon}</span>
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Bottom Sheet Menu (User menu on mobile) */}
      {bottomSheetOpen && (
        <>
          <div
            className="fixed inset-0 z-[var(--z-modal-backdrop)] bg-black/50"
            onClick={() => setBottomSheetOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed bottom-0 left-0 right-0 mx-auto z-[var(--z-modal)] bg-bg-elevated rounded-t-2xl border-t border-border-primary animate-slide-up max-h-[80vh] flex flex-col max-w-[480px]">
            <div className="flex items-center justify-between p-4 border-b border-border-primary">
              <h2 className="text-lg font-semibold text-text-primary">Menu</h2>
              <button
                onClick={() => setBottomSheetOpen(false)}
                className="p-2 rounded-lg text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="Delivery menu">
              {deliveryNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setBottomSheetOpen(false)}
                  className={`flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    pathname === item.href
                      ? 'bg-brand-secondary text-brand-primary'
                      : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary'
                  }`}
                  aria-current={pathname === item.href ? 'page' : undefined}
                >
                  <span className="h-6 w-6">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-border-primary">
                <div className="px-3 py-2 mb-3">
                  <p className="text-sm font-medium text-text-primary">{user.name}</p>
                  <p className="text-xs text-text-tertiary">{user.email}</p>
                </div>
                <Link
                  href="/delivery/profile"
                  onClick={() => setBottomSheetOpen(false)}
                  className="flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                >
                  <User className="h-5 w-5" />
                  Profile
                </Link>
                <Link
                  href="/delivery/settings"
                  onClick={() => setBottomSheetOpen(false)}
                  className="flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                >
                  <Settings className="h-5 w-5" />
                  Settings
                </Link>
                <button
                  onClick={() => setBottomSheetOpen(false)}
                  className="flex items-center gap-3 w-full px-3 py-3 rounded-lg text-base font-medium text-error hover:bg-bg-hover transition-colors mt-2"
                >
                  <LogOut className="h-5 w-5" />
                  Sign out
                </button>
              </div>
            </nav>
          </div>
        </>
      )}
    </div>
  );
}

function getPageTitle(pathname: string): string {
  const titles: Record<string, string> = {
    '/delivery': 'Active Orders',
    '/delivery/history': 'History',
    '/delivery/earnings': 'Earnings',
    '/delivery/profile': 'Profile',
    '/delivery/settings': 'Settings',
  };

  // Match exact or prefix
  for (const [path, title] of Object.entries(titles)) {
    if (pathname === path || pathname.startsWith(path + '/')) {
      return title;
    }
  }

  return 'Delivery';
}