import { PageHeader } from '@/components/ui/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Sparkles, Heart, Award, Leaf, Users, Clock } from 'lucide-react';
import PublicLayout from '@/components/layouts/PublicLayout';
import { publicMetadata } from '@/components/layouts/PublicLayout';

export const metadata = {
  ...publicMetadata,
  title: 'Our Story — TablePilot',
  description: 'Discover the passion and philosophy behind TablePilot — where culinary artistry meets genuine hospitality.',
};

const values = [
  {
    icon: Sparkles,
    title: 'Culinary Excellence',
    description: 'Every dish is crafted with precision, using the finest seasonal ingredients sourced from trusted local suppliers.',
  },
  {
    icon: Heart,
    title: 'Genuine Hospitality',
    description: 'We believe dining is about connection. Our team delivers warm, attentive service that makes every guest feel valued.',
  },
  {
    icon: Award,
    title: 'Uncompromising Quality',
    description: 'From kitchen to table, we maintain the highest standards. No shortcuts, no compromises — only exceptional experiences.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Practices',
    description: 'We honor our responsibility to the planet through mindful sourcing, waste reduction, and eco-conscious operations.',
  },
];

const timeline = [
  { year: '2010', title: 'Founded', description: 'TablePilot began as a small family restaurant with a big vision.' },
  { year: '2014', title: 'First Award', description: 'Recognized as Bangalore\'s Best New Restaurant by Food Critics Association.' },
  { year: '2018', title: 'Expansion', description: 'Opened our second location and launched our signature tasting menu.' },
  { year: '2022', title: 'Innovation', description: 'Introduced the TablePilot platform — revolutionizing restaurant management.' },
  { year: '2024', title: 'Today', description: 'Serving 50,000+ guests annually with a 4.9-star average rating.' },
];

const team = [
  { name: 'Chef Arjun Patel', role: 'Executive Chef', bio: '20+ years crafting Indian-fusion cuisine. Trained at Le Cordon Bleu, Paris.' },
  { name: 'Priya Sharma', role: 'Restaurant Director', bio: 'Hospitality veteran with a passion for creating memorable guest experiences.' },
  { name: 'Rajesh Kumar', role: 'Sommelier', bio: 'Certified sommelier curating our award-winning wine program.' },
];

export default function PublicAboutPage() {
  return (
    <PublicLayout>
      <div className="container py-8 md:py-12">
        <PageHeader
          title="Our Story"
          description="Discover the passion and philosophy behind TablePilot — where culinary artistry meets genuine hospitality."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'About', current: true },
          ]}
        />

        {/* Hero Story */}
        <section className="mb-16 md:mb-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">A Legacy of Flavor</h2>
              <div className="space-y-4 text-text-secondary text-lg leading-relaxed">
                <p>
                  Founded in 2010, TablePilot began with a simple mission: to bring world-class dining to Bangalore
                  while celebrating the rich culinary heritage of India. What started as a modest family restaurant
                  has blossomed into a celebrated destination for food lovers.
                </p>
                <p>
                  Our name reflects our philosophy — we pilot our guests through a journey of flavors, guiding them
                  through carefully curated menus that blend traditional techniques with contemporary innovation.
                  Every plate tells a story of provenance, passion, and precision.
                </p>
                <p>
                  Today, we&apos;re proud to have served over 50,000 guests, earned a 4.9-star rating, and been recognized
                  by leading culinary institutions. But our greatest achievement remains the same: the smile on a
                  guest&apos;s face after their first bite.
                </p>
              </div>
              <Button asChild className="mt-6">
                <Link href="/menu">Explore Our Menu <ArrowRight className="h-4 w-4 ml-2" /></Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-bg-tertiary">
                <div className="w-full h-full flex items-center justify-center">
                  <Sparkles className="h-24 w-24 text-brand-primary/20" />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8 p-6 bg-bg-elevated rounded-xl border border-border-primary shadow-xl max-w-xs">
                <div className="flex items-center gap-3">
                  <Award className="h-8 w-8 text-brand-primary" />
                  <div>
                    <p className="text-2xl font-bold text-text-primary">4.9</p>
                    <p className="text-sm text-text-secondary">Average Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mb-16 md:mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Our Values</h2>
            <p className="text-text-secondary text-lg">The principles that guide everything we do</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={value.title} variant="elevated" padding="lg" className="text-center animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent>
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-brand-secondary text-brand-primary mb-4">
                    <value.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">{value.title}</h3>
                  <p className="text-text-secondary">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-16 md:mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Our Journey</h2>
            <p className="text-text-secondary text-lg">Milestones that shaped who we are</p>
          </div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-brand-secondary" />
            {timeline.map((item, index) => (
              <div key={item.year} className="relative pl-20 pb-12 animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="absolute left-0 top-1 flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary text-text-inverse font-bold text-xl">
                  {item.year}
                </div>
                <Card variant="outlined" padding="md">
                  <CardContent>
                    <h3 className="text-lg font-semibold text-text-primary mb-1">{item.title}</h3>
                    <p className="text-text-secondary">{item.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="mb-16 md:mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Meet Our Team</h2>
            <p className="text-text-secondary text-lg">The passionate individuals behind your experience</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <Card key={member.name} variant="elevated" padding="lg" className="text-center animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent>
                  <div className="w-24 h-24 rounded-full bg-brand-secondary mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-12 w-12 text-brand-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary">{member.name}</h3>
                  <p className="text-brand-primary font-medium mb-3">{member.role}</p>
                  <p className="text-text-secondary text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section>
          <Card variant="outlined" className="bg-brand-50 dark:bg-brand-900/30 border-brand-200 dark:border-brand-800" padding="lg">
            <CardContent className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Experience TablePilot</h2>
              <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
                Join us for a dining experience that celebrates flavor, craft, and connection. Your table awaits.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="xl" asChild>
                  <Link href="/reservations">Reserve a Table <ArrowRight className="h-5 w-5 ml-2" /></Link>
                </Button>
                <Button variant="outline" size="xl" asChild>
                  <Link href="/menu">View Menu</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </PublicLayout>
  );
}