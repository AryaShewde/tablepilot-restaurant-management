import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, MapPin, Clock, Star, Truck, Shield, Utensils, Coffee, Wine, Sparkles } from 'lucide-react';
import PublicLayout from '@/components/layouts/PublicLayout';
import { publicMetadata } from '@/components/layouts/PublicLayout';

export const metadata = publicMetadata;

const features = [
  {
    icon: Utensils,
    title: 'Exquisite Cuisine',
    description: 'Curated menu featuring seasonal ingredients and culinary mastery.',
  },
  {
    icon: Wine,
    title: 'Fine Wine Selection',
    description: 'Hand-picked wines from renowned vineyards around the world.',
  },
  {
    icon: Coffee,
    title: 'Artisan Coffee',
    description: 'Single-origin beans roasted to perfection by local artisans.',
  },
  {
    icon: Sparkles,
    title: 'Elegant Ambience',
    description: 'Sophisticated dining space designed for memorable experiences.',
  },
];

const stats = [
  { value: '15+', label: 'Years of Excellence' },
  { value: '500+', label: 'Signature Dishes' },
  { value: '50k+', label: 'Happy Guests' },
  { value: '4.9', label: 'Average Rating' },
];

const infoItems = [
  { icon: MapPin, label: '123 MG Road, Bangalore', href: 'https://maps.google.com' },
  { icon: Clock, label: 'Daily 11:00 AM - 11:00 PM', href: null },
  { icon: Truck, label: 'Delivery within 10km', href: '/menu' },
  { icon: Shield, label: 'Safe &amp; Hygienic Dining', href: null },
];

export default function PublicHomePage() {
  return (
    <PublicLayout>
      <div className="flex flex-col">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-brand-50 via-neutral-50 to-neutral-100 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-900">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23d67238%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50" />
          <div className="container relative py-20 md:py-32">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-secondary text-brand-text text-sm font-medium mb-6 animate-fade-in">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary" />
                </span>
                Now Open for Reservations
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6 animate-slide-up">
                Experience Culinary{' '}
                <span className="text-brand-primary">Excellence</span> at TablePilot
              </h1>
              <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '100ms' }}>
                Where premium ingredients meet culinary artistry. Join us for an unforgettable dining experience in the heart of Bangalore.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
                <Button size="xl" asChild>
                  <Link href="/reservations">
                    Reserve a Table
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="xl" asChild>
                  <Link href="/menu">
                    View Our Menu
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <svg className="h-6 w-6 text-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 md:py-24 bg-bg-secondary border-y border-border-primary">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={stat.label} className="text-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="text-3xl md:text-4xl font-bold text-brand-primary mb-2">{stat.value}</div>
                  <div className="text-text-secondary text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-bg-primary">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Why Choose TablePilot</h2>
              <p className="text-text-secondary text-lg">Every detail crafted for an exceptional dining experience</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card key={feature.title} variant="elevated" padding="lg" className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <CardContent className="text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-brand-secondary text-brand-primary mb-4">
                      <feature.icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-semibold text-text-primary mb-2">{feature.title}</h3>
                    <p className="text-text-secondary">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-brand-primary">
          <div className="container">
            <Card variant="outlined" className="bg-brand-900/50 border-brand-800" padding="lg">
              <CardContent className="text-center text-text-inverse">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready for an Unforgettable Experience?</h2>
                <p className="text-brand-200 text-lg mb-8 max-w-2xl mx-auto">
                  Reserve your table today and discover why TablePilot is Bangalore&apos;s premier dining destination.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button size="xl" variant="secondary" asChild>
                    <Link href="/reservations" className="text-brand-primary hover:bg-brand-200">
                      Book Your Table
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Link>
                  </Button>
                  <Button size="xl" variant="ghost" asChild>
                    <Link href="/menu" className="text-brand-100 hover:text-text-inverse">
                      Explore Menu
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Info Section */}
        <section className="py-16 md:py-24 bg-bg-secondary">
          <div className="container">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {infoItems.map((item, index) => (
                <div key={item.label} className="text-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-secondary text-brand-primary mb-4">
                    <item.icon className="h-6 w-6" />
                  </div>
                  {item.href ? (
                    <a href={item.href} className="text-text-primary hover:text-brand-primary transition-colors font-medium block mb-1">
                      {item.label}
                    </a>
                  ) : (
                    <span className="text-text-primary font-medium block mb-1">{item.label}</span>
                  )}
                  <p className="text-text-secondary text-sm">Available daily</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}