import { PageHeader } from '@/components/ui/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState, EmptyStateNoReservationsIcon } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock, Users, MapPin } from 'lucide-react';
import PublicLayout from '@/components/layouts/PublicLayout';
import { publicMetadata } from '@/components/layouts/PublicLayout';

export const metadata = {
  ...publicMetadata,
  title: 'Reserve a Table — TablePilot',
  description: 'Book your dining experience at TablePilot. Select your preferred date, time, and party size.',
};

export default function PublicReservationsPage() {
  return (
    <PublicLayout>
      <div className="container py-8 md:py-12">
        <PageHeader
          title="Reserve a Table"
          description="Book your dining experience at TablePilot. Select your preferred date, time, and party size."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Reservations', current: true },
          ]}
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Reservation Form - Coming Soon */}
          <div className="lg:col-span-2 space-y-6">
            <Card variant="elevated" padding="lg">
              <CardContent>
                <EmptyState
                  icon={<EmptyStateNoReservationsIcon />}
                  title="Online Reservations Coming Soon"
                  description="Our reservation system is being prepared. You'll be able to select date, time, party size, and special requests."
                  size="lg"
                  action={
                    <Button asChild>
                      <Link href="/">
                        <ArrowRight className="h-4 w-4 ml-2" />
                        Back to Home
                      </Link>
                    </Button>
                  }
                />
              </CardContent>
            </Card>
          </div>

          {/* Info Sidebar */}
          <div className="space-y-6">
            <Card variant="elevated" padding="lg">
              <CardContent>
                <h3 className="text-lg font-semibold text-text-primary mb-4">Reservation Details</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-brand-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-text-primary">Advance Booking</p>
                      <p className="text-text-secondary">Up to 30 days in advance</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-brand-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-text-primary">Duration</p>
                      <p className="text-text-secondary">90 minutes per reservation</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-brand-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-text-primary">Party Size</p>
                      <p className="text-text-secondary">Up to 10 guests (larger groups by request)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-brand-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-text-primary">Location</p>
                      <p className="text-text-secondary">123 MG Road, Bangalore</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card variant="elevated" padding="lg">
              <CardContent>
                <h3 className="text-lg font-semibold text-text-primary mb-4">Special Occasions</h3>
                <p className="text-text-secondary text-sm mb-4">
                  Celebrating something special? Let us know about birthdays, anniversaries, or other occasions when booking.
                </p>
                <Button variant="outline" className="w-full">
                  Contact Us for Private Events
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}