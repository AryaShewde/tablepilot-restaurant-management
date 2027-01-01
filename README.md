# TablePilot — Restaurant Management Platform

A complete full-stack restaurant management platform built as a professional portfolio and freelancing proof-of-work project.

## Overview

**TablePilot** is a comprehensive restaurant management system that includes:

- **Public Restaurant Website** — Home, Menu, Gallery, About, Contact, FAQ, Offers
- **Customer Accounts & Ordering** — Registration, profiles, cart, checkout, order history
- **Reservation System** — Table booking, capacity management, approval workflows
- **Management Dashboard** — Analytics, orders, menu, customers, inventory, reports, staff, settings
- **Point of Sale (POS)** — Walk-in/dine-in orders, customizations, discounts, receipts, cash management
- **Delivery Staff Interface** — Mobile-first order assignment, status tracking, history

## Technology Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript 5 (Strict Mode) |
| **Runtime** | React 19 |
| **Database** | PostgreSQL (Neon) |
| **ORM** | Prisma |
| **Styling** | Tailwind CSS 4 |
| **UI Components** | shadcn/ui + Radix UI |
| **Icons** | Lucide React |
| **Forms** | React Hook Form + Zod |
| **Server State** | TanStack Query |
| **Client State** | Redux Toolkit |
| **Charts** | Recharts |
| **Image Processing** | Sharp (WebP, PostgreSQL BYTEA) |
| **Email** | Resend |
| **Payments** | Razorpay (Test Mode) |
| **Authentication** | NextAuth v5 |
| **Testing** | Vitest + React Testing Library + Playwright |
| **Package Manager** | pnpm |

## Project Structure

```
src/
├── app/
│   ├── (public)/          # Customer-facing pages
│   ├── (dashboard)/       # Management dashboard
│   ├── (pos)/             # Point of Sale
│   ├── (delivery)/        # Delivery interface
│   └── api/               # API routes
├── components/            # Reusable UI components
├── lib/                   # Utilities, validations, services
├── hooks/                 # Custom React hooks
├── store/                 # Redux store
├── types/                 # TypeScript types
└── prisma/                # Database schema
```

## Development

```bash
# Install dependencies
pnpm install

# Start development server (port 3100)
pnpm dev

# Type checking
pnpm type-check

# Linting
pnpm lint

# Run tests
pnpm test           # Unit/integration tests
pnpm test:e2e       # E2E tests

# Production build
pnpm build

# Start production server
pnpm start
```

## Environment

Requires configuration for:
- Neon PostgreSQL (`DATABASE_URL`)
- NextAuth (`AUTH_SECRET`, `AUTH_PASSWORD_PEPPER`)
- Resend (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`)
- Razorpay Test Mode (`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`)

See `.env` for all required variables (not committed to Git).

## License

Private project — portfolio demonstration only.