'use client';

import { PageHeader } from '@/components/ui/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { EmptyState, EmptyStateIcons } from '@/components/ui/empty-state';
import { SkeletonCard } from '@/components/ui/skeleton';
import { TrendingUp, ShoppingCart, Calendar, Users, Package, DollarSign, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const stats = [
  { label: "Today's Revenue", value: '₹1,24,500', change: '+12.5%', changeType: 'positive', icon: DollarSign },
  { label: 'Active Orders', value: '23', change: '5 preparing', changeType: 'neutral', icon: ShoppingCart },
  { label: 'Reservations', value: '18', change: '3 pending', changeType: 'neutral', icon: Calendar },
  { label: 'Tables Occupied', value: '8/12', change: '67% capacity', changeType: 'positive', icon: Users },
];

const recentOrders = [
  { id: 'ORD-001', customer: 'Rajesh Kumar', items: 3, total: '₹2,450', status: 'PREPARING', time: '5 min ago' },
  { id: 'ORD-002', customer: 'Priya Sharma', items: 2, total: '₹1,800', status: 'READY', time: '12 min ago' },
  { id: 'ORD-003', customer: 'Amit Patel', items: 4, total: '₹3,200', status: 'CONFIRMED', time: '18 min ago' },
  { id: 'ORD-004', customer: 'Sneha Reddy', items: 1, total: '₹850', status: 'PENDING', time: '25 min ago' },
];

const upcomingReservations = [
  { id: 'RES-001', customer: 'Vikram Singh', time: '19:30', guests: 4, table: 'Table 5', status: 'CONFIRMED' },
  { id: 'RES-002', customer: 'Anita Desai', time: '20:00', guests: 2, table: 'Table 2', status: 'CONFIRMED' },
  { id: 'RES-003', customer: 'Rohit Gupta', time: '20:30', guests: 6, table: 'Table 8', status: 'PENDING' },
];

const inventoryAlerts = [
  { item: 'Fresh Basil', current: '0.5 kg', threshold: '1 kg', status: 'LOW' },
  { item: 'King Prawns', current: '2 kg', threshold: '3 kg', status: 'LOW' },
  { item: 'Truffle Oil', current: '100 ml', threshold: '200 ml', status: 'CRITICAL' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Overview"
        description="Real-time snapshot of your restaurant's performance"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Clock className="h-4 w-4 mr-1" />
              Last 24h
            </Button>
            <Button variant="primary" size="sm" asChild>
              <Link href="/dashboard/reports">
                View Reports
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        }
      />

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={stat.label} variant="elevated" padding="lg" className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <CardContent className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-secondary">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold text-text-primary">{stat.value}</p>
                <div className="mt-2 flex items-center gap-2">
                  <Badge variant={stat.changeType === 'positive' ? 'success' : stat.changeType === 'negative' ? 'error' : 'neutral'} size="sm">
                    {stat.change}
                  </Badge>
                  {stat.changeType === 'positive' && <TrendingUp className="h-3 w-3 text-success" />}
                </div>
              </div>
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-secondary flex items-center justify-center">
                <stat.icon className="h-6 w-6 text-brand-primary" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 space-y-6">
          <Card variant="elevated" padding="none">
            <CardHeader className="p-6 border-b border-border-primary">
              <div className="flex items-center justify-between">
                <CardTitle>Recent Orders</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/dashboard/orders">View All <ArrowRight className="h-4 w-4 ml-1" /></Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border-primary">
                      <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Order</th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Customer</th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Items</th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Total</th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-primary">
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-bg-hover transition-colors">
                        <td className="px-6 py-4">
                          <span className="font-mono text-sm font-medium text-text-primary">{order.id}</span>
                        </td>
                        <td className="px-6 py-4 text-text-primary">{order.customer}</td>
                        <td className="px-6 py-4 text-text-secondary">{order.items}</td>
                        <td className="px-6 py-4 font-medium text-text-primary">{order.total}</td>
                        <td className="px-6 py-4">
                          <Badge
                            variant={
                              order.status === 'READY' ? 'success' :
                              order.status === 'PREPARING' ? 'info' :
                              order.status === 'CONFIRMED' ? 'brand' : 'neutral'
                            }
                            size="sm"
                            dot
                          >
                            {order.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-text-tertiary text-sm">{order.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Reservations */}
          <Card variant="elevated" padding="none">
            <CardHeader className="p-6 border-b border-border-primary">
              <div className="flex items-center justify-between">
                <CardTitle>Upcoming Reservations</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/dashboard/reservations">View All <ArrowRight className="h-4 w-4 ml-1" /></Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border-primary">
                      <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Reservation</th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Customer</th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Time</th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Guests</th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Table</th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-text-secondary">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-primary">
                    {upcomingReservations.map((res) => (
                      <tr key={res.id} className="hover:bg-bg-hover transition-colors">
                        <td className="px-6 py-4">
                          <span className="font-mono text-sm font-medium text-text-primary">{res.id}</span>
                        </td>
                        <td className="px-6 py-4 text-text-primary">{res.customer}</td>
                        <td className="px-6 py-4 text-text-secondary">{res.time}</td>
                        <td className="px-6 py-4 text-text-secondary">{res.guests}</td>
                        <td className="px-6 py-4 font-medium text-text-primary">{res.table}</td>
                        <td className="px-6 py-4">
                          <Badge
                            variant={res.status === 'CONFIRMED' ? 'success' : 'warning'}
                            size="sm"
                            dot
                          >
                            {res.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Inventory Alerts */}
          <Card variant="elevated" padding="none">
            <CardHeader className="p-6 border-b border-border-primary">
              <div className="flex items-center justify-between">
                <CardTitle>Inventory Alerts</CardTitle>
                <Badge variant="error" size="sm">3 Items</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border-primary">
                {inventoryAlerts.map((alert) => (
                  <div key={alert.item} className="p-4 hover:bg-bg-hover transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-text-primary">{alert.item}</p>
                        <p className="text-sm text-text-secondary">Current: {alert.current} • Threshold: {alert.threshold}</p>
                      </div>
                      <Badge
                        variant={alert.status === 'CRITICAL' ? 'error' : 'warning'}
                        size="sm"
                      >
                        {alert.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-border-primary">
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/dashboard/inventory">View Inventory</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card variant="elevated" padding="lg">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start gap-3" asChild>
                <Link href="/pos">
                  <ShoppingCart className="h-5 w-5" />
                  Open POS
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3" asChild>
                <Link href="/dashboard/menu">
                  <Package className="h-5 w-5" />
                  Manage Menu
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3" asChild>
                <Link href="/dashboard/staff">
                  <Users className="h-5 w-5" />
                  Staff Schedule
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3" asChild>
                <Link href="/dashboard/coupons">
                  <DollarSign className="h-5 w-5" />
                  Create Coupon
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}