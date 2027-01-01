'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Truck, Package, MapPin, User, Settings, LogOut, Bell, Menu, X, Home, ChevronLeft } from 'lucide-react';

const deliveryNavItems = [
  { label: 'Active Orders', href: '/delivery', icon: <Package className="h-5 w-5" /> },
  { label: 'History', href: '/delivery/history', icon: <Truck className="h-5 w-5" /> },
  { label: 'Earnings', href: '/delivery/earnings', icon: <MapPin className="h-5 w-5" /> },
];

export default function DeliveryLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [bottomSheetOpen, setBottomSheetOpen] = useState(false);

  const user = {
    name: 'Delivery Partner',
    email: 'delivery@tablepilot.com',
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary antialiased" style={{ maxWidth: '480px', margin: '0 auto' }}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="flex flex-col h-full relative">
            {/* Header */}
            <header className="sticky top-0 z-[var(--z-sticky)] h-14 bg-bg-elevated/95 backdrop-blur-sm border-b border-border-primary flex items-center justify-between px-4">
              <div className="flex items-center gap-3">
                <Link
                  href="/delivery"
                  className="flex items-center gap-2 font-semibold text-lg text-text-primary"
                  aria-label="TablePilot Delivery"
                >
                  <svg className="h-7 w-7 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                  <span className="hidden sm:block">Delivery</span>
                </Link>
              </div>

              <div className="flex items-center gap-2">
                <ThemeToggle />
                <button
                  className="relative p-2 rounded-lg text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                  aria-label="Notifications"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-error text-text-inverse text-[10px] font-medium flex items-center justify-center">
                    1
                  </span>
                </button>
                <button
                  className="p-2 rounded-lg text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                  onClick={() => setBottomSheetOpen(true)}
                  aria-label="Open menu"
                  aria-expanded={bottomSheetOpen}
                >
                  <Menu className="h-6 w-6" />
                </button>
              </div>
            </header>

            {/* Main Content */}
            <main id="main-content" className="flex-1 overflow-auto p-4 pb-20" role="main">
              {children}
            </main>

            {/* Bottom Navigation - Mobile */}
            <nav className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto h-14 bg-bg-elevated/95 backdrop-blur-sm border-t border-border-primary flex items-center justify-around z-[var(--z-fixed)]" aria-label="Bottom navigation">
              {deliveryNavItems.map((item) => (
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

            {/* Bottom Sheet Menu */}
            {bottomSheetOpen && (
              <>
                <div
                  className="fixed inset-0 z-[var(--z-modal-backdrop)] bg-black/50"
                  onClick={() => setBottomSheetOpen(false)}
                  aria-hidden="true"
                />
                <div className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto z-[var(--z-modal)] bg-bg-elevated rounded-t-2xl border-t border-border-primary animate-slide-up max-h-[80vh] flex flex-col">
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
        </div>
  );
}