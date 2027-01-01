'use client';

import { PageHeader } from '@/components/ui/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { EmptyState, EmptyStateIcons } from '@/components/ui/empty-state';
import { Package, MapPin, Clock, Navigation, CheckCircle, Truck, AlertTriangle, MoreVertical, Phone, MessageSquare } from 'lucide-react';
import Link from 'next/link';

const activeOrders = [
  {
    id: 'ORD-045',
    customer: 'Rajesh Kumar',
    address: '456 Residential Area, Apt 101, Bangalore 560002',
    distance: '3.2 km',
    items: 3,
    total: '₹2,450',
    status: 'PICKUP',
    time: '5 min ago',
    eta: '15 min',
  },
  {
    id: 'ORD-046',
    customer: 'Priya Sharma',
    address: '789 Commercial Complex, Bangalore 560001',
    distance: '1.8 km',
    items: 2,
    total: '₹1,800',
    status: 'DELIVERING',
    time: '12 min ago',
    eta: '8 min',
  },
];

const completedToday = [
  { id: 'ORD-042', customer: 'Amit Patel', total: '₹3,200', tip: '₹150', time: '14:30' },
  { id: 'ORD-041', customer: 'Sneha Reddy', total: '₹850', tip: '₹50', time: '13:15' },
  { id: 'ORD-040', customer: 'Vikram Singh', total: '₹1,650', tip: '₹100', time: '12:45' },
];

const earnings = {
  today: '₹2,450',
  thisWeek: '₹18,750',
  thisMonth: '₹72,300',
  deliveries: 47,
};

const statusConfig = {
  PICKUP: { label: 'Pick Up', variant: 'info' as const, icon: Navigation, nextAction: 'Navigate to Restaurant' },
  DELIVERING: { label: 'Delivering', variant: 'success' as const, icon: Truck, nextAction: 'Navigate to Customer' },
  DELIVERED: { label: 'Delivered', variant: 'success' as const, icon: CheckCircle, nextAction: '' },
};

export default function DeliveryPage() {
  return (
    <div className="space-y-6 pb-28">
      <PageHeader
        title="Active Orders"
        description="Manage your deliveries efficiently"
        variant="minimal"
      />

      {/* Earnings Summary */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <Card variant="elevated" padding="md" className="text-center">
          <CardContent>
            <p className="text-2xl font-bold text-brand-primary">{earnings.today}</p>
            <p className="text-xs text-text-tertiary">Today&apos;s Earnings</p>
          </CardContent>
        </Card>
        <Card variant="elevated" padding="md" className="text-center">
          <CardContent>
            <p className="text-2xl font-bold text-success">{earnings.deliveries}</p>
            <p className="text-xs text-text-tertiary">Deliveries This Month</p>
          </CardContent>
        </Card>
        <Card variant="elevated" padding="md" className="text-center">
          <CardContent>
            <p className="text-2xl font-bold text-text-primary">{earnings.thisWeek}</p>
            <p className="text-xs text-text-tertiary">This Week</p>
          </CardContent>
        </Card>
        <Card variant="elevated" padding="md" className="text-center">
          <CardContent>
            <p className="text-2xl font-bold text-text-primary">{earnings.thisMonth}</p>
            <p className="text-xs text-text-tertiary">This Month</p>
          </CardContent>
        </Card>
      </div>

      {/* Active Orders */}
      {activeOrders.length > 0 ? (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text-primary">Active Deliveries</h3>
          {activeOrders.map((order) => {
            const config = statusConfig[order.status as keyof typeof statusConfig];
            const Icon = config.icon;

            return (
              <Card key={order.id} variant="elevated" padding="lg" className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-sm font-medium text-text-primary">{order.id}</span>
                      <Badge variant={config.variant} size="sm" dot>
                        <Icon className="h-3 w-3" />
                        {config.label}
                      </Badge>
                    </div>
                    <p className="text-text-secondary text-sm">{order.time} • {order.distance}</p>
                  </div>
                  <p className="text-lg font-bold text-brand-primary">{order.total}</p>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-start gap-3 p-3 bg-bg-tertiary rounded-lg">
                    <MapPin className="h-5 w-5 text-brand-primary mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-text-primary">{order.customer}</p>
                      <p className="text-sm text-text-secondary truncate">{order.address}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-text-secondary">
                    <span className="flex items-center gap-1">
                      <Package className="h-4 w-4" />
                      {order.items} items
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      ETA: {order.eta}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {config.nextAction && (
                    <Button className="flex-1" variant="primary" size="lg">
                      <Icon className="h-5 w-5 mr-2" />
                      {config.nextAction}
                    </Button>
                  )}
                  <Button variant="outline" size="lg" className="flex-1">
                    <Phone className="h-5 w-5 mr-2" />
                    Call
                  </Button>
                  <Button variant="ghost" size="lg">
                    <MessageSquare className="h-5 w-5" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card variant="elevated" padding="lg">
          <CardContent>
            <EmptyState
              icon={EmptyStateIcons.NoOrders()}
              title="No Active Deliveries"
              description="You're all caught up! New delivery assignments will appear here."
              size="lg"
            />
          </CardContent>
        </Card>
      )}

      {/* Completed Today */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Completed Today</h3>
        <Card variant="elevated" padding="none">
          <CardContent className="p-0">
            <div className="divide-y divide-border-primary">
              {completedToday.map((order) => (
                <div key={order.id} className="p-4 flex items-center justify-between hover:bg-bg-hover transition-colors">
                  <div>
                    <p className="font-medium text-text-primary">{order.id}</p>
                    <p className="text-sm text-text-secondary">{order.customer} • {order.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-text-primary">{order.total}</p>
                    <p className="text-sm text-success">+ {order.tip} tip</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}