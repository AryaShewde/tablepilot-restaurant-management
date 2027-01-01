import { PageHeader } from '@/components/ui/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState, EmptyStateNoMenuItemsIcon } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Search, Filter } from 'lucide-react';
import PublicLayout from '@/components/layouts/PublicLayout';
import { publicMetadata } from '@/components/layouts/PublicLayout';

export const metadata = {
  ...publicMetadata,
  title: 'Our Menu — TablePilot',
  description: 'Explore our curated selection of signature dishes, fine wines, and artisan beverages at TablePilot.',
};

export default function PublicMenuPage() {
  return (
    <PublicLayout>
      <div className="container py-8 md:py-12">
        <PageHeader
          title="Our Menu"
          description="Explore our curated selection of signature dishes, fine wines, and artisan beverages."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Menu', current: true },
          ]}
          actions={
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <Filter className="h-4 w-4 mr-1" />
                Filter
              </Button>
              <Button variant="ghost" size="sm">
                <Search className="h-4 w-4 mr-1" />
                Search
              </Button>
            </div>
          }
        />

        <div className="space-y-8">
          {/* Categories will be loaded here in later phases */}
          <Card variant="elevated" padding="lg">
            <CardContent>
              <EmptyState
                icon={<EmptyStateNoMenuItemsIcon />}
                title="Menu Coming Soon"
                description="Our menu management system is being prepared. Signature dishes, seasonal specials, and beverage selections will appear here."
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
      </div>
    </PublicLayout>
  );
}