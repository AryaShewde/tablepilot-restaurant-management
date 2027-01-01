'use client';

import { PageHeader } from '@/components/ui/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { EmptyState, EmptyStateIcons } from '@/components/ui/empty-state';
import { Plus, Grid, CreditCard, ChefHat, Truck, X, Check, Clock, MoreHorizontal } from 'lucide-react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const tables = [
  { number: '1', capacity: 2, status: 'AVAILABLE', zone: 'Window' },
  { number: '2', capacity: 2, status: 'OCCUPIED', zone: 'Window', orderId: 'ORD-045', guests: 2, duration: '45 min' },
  { number: '3', capacity: 4, status: 'AVAILABLE', zone: 'Main' },
  { number: '4', capacity: 4, status: 'OCCUPIED', zone: 'Main', orderId: 'ORD-046', guests: 3, duration: '32 min' },
  { number: '5', capacity: 4, status: 'RESERVED', zone: 'Main', reservationTime: '19:30' },
  { number: '6', capacity: 6, status: 'AVAILABLE', zone: 'Main' },
  { number: '7', capacity: 6, status: 'OCCUPIED', zone: 'Private', orderId: 'ORD-047', guests: 5, duration: '1 hr 12 min' },
  { number: '8', capacity: 8, status: 'AVAILABLE', zone: 'Private' },
  { number: '9', capacity: 2, status: 'AVAILABLE', zone: 'Bar' },
  { number: '10', capacity: 2, status: 'OCCUPIED', zone: 'Bar', orderId: 'ORD-048', guests: 2, duration: '28 min' },
  { number: '11', capacity: 4, status: 'MAINTENANCE', zone: 'Bar' },
  { number: '12', capacity: 4, status: 'AVAILABLE', zone: 'Bar' },
];

const statusConfig = {
  AVAILABLE: { label: 'Available', variant: 'success' as const, icon: Check },
  OCCUPIED: { label: 'Occupied', variant: 'info' as const, icon: Clock },
  RESERVED: { label: 'Reserved', variant: 'warning' as const, icon: Clock },
  MAINTENANCE: { label: 'Maintenance', variant: 'neutral' as const, icon: X },
};

export default function POSPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Tables"
        description="Manage tables, orders, and reservations"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Grid className="h-4 w-4 mr-1" />
              Grid View
            </Button>
            <Button variant="primary" size="sm">
              <Plus className="h-4 w-4 mr-1" />
              New Order
            </Button>
          </div>
        }
      />

      {/* Quick Stats */}
      <div className="grid sm:grid-cols-4 gap-4 mb-6">
        <Card variant="elevated" padding="md" className="text-center">
          <CardContent>
            <p className="text-3xl font-bold text-success">8</p>
            <p className="text-sm text-text-secondary">Available</p>
          </CardContent>
        </Card>
        <Card variant="elevated" padding="md" className="text-center">
          <CardContent>
            <p className="text-3xl font-bold text-info">3</p>
            <p className="text-sm text-text-secondary">Occupied</p>
          </CardContent>
        </Card>
        <Card variant="elevated" padding="md" className="text-center">
          <CardContent>
            <p className="text-3xl font-bold text-warning">1</p>
            <p className="text-sm text-text-secondary">Reserved</p>
          </CardContent>
        </Card>
        <Card variant="elevated" padding="md" className="text-center">
          <CardContent>
            <p className="text-3xl font-bold text-neutral">1</p>
            <p className="text-sm text-text-secondary">Maintenance</p>
          </CardContent>
        </Card>
      </div>

      {/* Table Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {tables.map((table) => {
          const config = statusConfig[table.status as keyof typeof statusConfig];
          const Icon = config.icon;

          return (
            <Card
              key={table.number}
              variant={table.status === 'AVAILABLE' ? 'interactive' : 'elevated'}
              padding="md"
              className="relative"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-2xl font-bold text-text-primary">Table {table.number}</p>
                  <p className="text-sm text-text-tertiary">{table.capacity} guests • {table.zone}</p>
                </div>
                <Badge variant={config.variant} size="sm" dot>
                  <Icon className="h-3 w-3" />
                  {config.label}
                </Badge>
              </div>

              {table.status === 'OCCUPIED' && (
                <div className="space-y-2 p-3 bg-bg-tertiary rounded-lg mb-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Order</span>
                    <span className="font-mono font-medium text-text-primary">{table.orderId}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Guests</span>
                    <span className="text-text-primary">{table.guests}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Duration</span>
                    <span className="text-text-primary">{table.duration}</span>
                  </div>
                </div>
              )}

              {table.status === 'RESERVED' && (
                <div className="space-y-2 p-3 bg-bg-tertiary rounded-lg mb-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Reserved for</span>
                    <span className="font-medium text-text-primary">{table.reservationTime}</span>
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                {table.status === 'AVAILABLE' && (
                  <>
                    <Button className="flex-1" variant="primary" size="sm">
                      <Plus className="h-4 w-4 mr-1" />
                      New Order
                    </Button>
                    <Button variant="outline" size="sm">
                      <ChefHat className="h-4 w-4" />
                    </Button>
                  </>
                )}
                {table.status === 'OCCUPIED' && (
                  <>
                    <Button className="flex-1" variant="primary" size="sm">
                      <CreditCard className="h-4 w-4 mr-1" />
                      Pay
                    </Button>
                    <Button variant="outline" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </>
                )}
                {table.status === 'RESERVED' && (
                  <>
                    <Button className="flex-1" variant="outline" size="sm">
                      <Check className="h-4 w-4 mr-1" />
                      Seat
                    </Button>
                    <Button variant="ghost" size="sm">
                      <X className="h-4 w-4" />
                    </Button>
                  </>
                )}
                {table.status === 'MAINTENANCE' && (
                  <Button className="flex-1" variant="outline" size="sm" disabled>
                    Maintenance
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto lg:max-w-none lg:mx-auto p-4 bg-bg-elevated/95 backdrop-blur-sm border-t border-border-primary flex items-center justify-between gap-4">
        <div className="flex-1 flex items-center gap-4 overflow-x-auto">
          <Button variant="outline" size="sm">
            <Truck className="h-4 w-4 mr-1" />
            Delivery
          </Button>
          <Button variant="outline" size="sm">
            <CreditCard className="h-4 w-4 mr-1" />
            Takeaway
          </Button>
          <Button variant="outline" size="sm">
            <ChefHat className="h-4 w-4 mr-1" />
            Kitchen View
          </Button>
        </div>
        <Button variant="primary" size="lg" className="lg:hidden">
          <Plus className="h-5 w-5 mr-2" />
          New Order
        </Button>
      </div>
    </div>
  );
}