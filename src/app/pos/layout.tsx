'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { LayoutDashboard, Grid, X, LogOut, User, Settings, Bell, ChevronLeft, ChevronRight } from 'lucide-react';

const posNavItems = [
  { label: 'Tables', href: '/pos', icon: <Grid className="h-5 w-5" /> },
  { label: 'Orders', href: '/pos/orders', icon: <LayoutDashboard className="h-5 w-5" /> },
];

export default function POSLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [compactMode, setCompactMode] = useState(false);

  const user = {
    name: 'Cashier',
    email: 'cashier@tablepilot.com',
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary antialiased overflow-hidden">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="flex h-full">
        {/* Compact Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-[var(--z-fixed)] bg-bg-elevated border-r border-border-primary transition-all duration-300 flex flex-col ${
            compactMode ? 'w-16' : 'w-56'
          } ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
          aria-label="POS Navigation"
        >
          <div className="h-16 flex items-center justify-between px-4 border-b border-border-primary">
            <Link
              href="/pos"
              className={`flex items-center gap-2 font-semibold text-lg text-text-primary transition-all duration-300 ${
                compactMode ? 'justify-center' : ''
              }`}
              aria-label="TablePilot POS"
            >
              <svg className="h-7 w-7 text-brand-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
              {!compactMode && <span className="truncate">TablePilot POS</span>}
            </Link>
            {!compactMode && (
              <button
                onClick={() => setCompactMode(!compactMode)}
                className="p-1.5 rounded-lg text-text-tertiary hover:bg-bg-hover hover:text-text-primary transition-colors"
                aria-label={compactMode ? 'Expand sidebar' : 'Collapse sidebar'}
                title={compactMode ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}
          </div>

          <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="POS Navigation">
            {posNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? 'bg-brand-secondary text-brand-primary'
                    : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary'
                } ${compactMode ? 'justify-center' : ''}`}
                aria-current={pathname === item.href ? 'page' : undefined}
                title={compactMode ? item.label : undefined}
                onClick={() => setSidebarOpen(false)}
              >
                <span className="h-5 w-5 flex-shrink-0">{item.icon}</span>
                {!compactMode && <span className="flex-1 truncate">{item.label}</span>}
              </Link>
            ))}
          </nav>

          <div className="p-3 border-t border-border-primary space-y-2">
            <div className={`px-3 py-2 ${compactMode ? 'hidden' : ''}`}>
              <p className="text-sm font-medium text-text-primary truncate">{user.name}</p>
              <p className="text-xs text-text-tertiary truncate">{user.email}</p>
            </div>
            <Link
              href="/pos/profile"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors ${compactMode ? 'justify-center' : ''}`}
              title={compactMode ? 'Profile' : undefined}
              onClick={() => setSidebarOpen(false)}
            >
              <User className="h-5 w-5 flex-shrink-0" />
              {!compactMode && <span>Profile</span>}
            </Link>
            <Link
              href="/pos/settings"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors ${compactMode ? 'justify-center' : ''}`}
              title={compactMode ? 'Settings' : undefined}
              onClick={() => setSidebarOpen(false)}
            >
              <Settings className="h-5 w-5 flex-shrink-0" />
              {!compactMode && <span>Settings</span>}
            </Link>
            <button
              className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-error hover:bg-bg-hover transition-colors ${compactMode ? 'justify-center' : ''}`}
              title={compactMode ? 'Sign out' : undefined}
              onClick={() => setSidebarOpen(false)}
            >
              <LogOut className="h-5 w-5 flex-shrink-0" />
              {!compactMode && <span>Sign out</span>}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0 transition-all duration-300" style={{ marginLeft: compactMode ? '4rem' : '14rem' }}>
          {/* Top Bar */}
          <header className="sticky top-0 z-[var(--z-sticky)] h-14 bg-bg-elevated/95 backdrop-blur-sm border-b border-border-primary flex items-center justify-between px-4 lg:px-6">
            <div className="flex items-center gap-3">
              {/* Mobile sidebar toggle */}
              <button
                className="lg:hidden p-2 rounded-lg text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open navigation"
                aria-expanded={sidebarOpen}
              >
                <Grid className="h-6 w-6" />
              </button>

              {/* Current context */}
              <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 bg-bg-tertiary rounded-lg">
                <span className="text-xs font-medium text-text-tertiary uppercase tracking-wider">Table</span>
                <span className="px-2 py-0.5 text-sm font-semibold text-brand-primary bg-brand-secondary rounded-md">12</span>
                <span className="text-xs text-text-tertiary">•</span>
                <span className="px-2 py-0.5 text-sm font-medium text-text-secondary bg-bg-secondary rounded-md">4 Guests</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                className="relative p-2 rounded-lg text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors lg:hidden"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
              </button>
              <div className="hidden lg:flex items-center gap-2">
                <button
                  className="relative p-2 rounded-lg text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                  aria-label="Notifications"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-error text-text-inverse text-[10px] font-medium flex items-center justify-center">
                    2
                  </span>
                </button>
                <div className="w-px h-6 bg-border-primary mx-1" />
                <div className="relative">
                  <button
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                    aria-label="User menu"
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

          {/* Main Workspace */}
          <main id="main-content" className="flex-1 overflow-auto p-4 lg:p-6" role="main">
            {children}
          </main>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-[var(--z-modal-backdrop)] bg-black/50"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
    </div>
  );
}