import { PageHeader } from '@/components/ui/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, Textarea, Label } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { MapPin, Phone, Mail, Clock, MapPin as MapPinIcon, Send } from 'lucide-react';
import PublicLayout from '@/components/layouts/PublicLayout';
import { publicMetadata } from '@/components/layouts/PublicLayout';

export const metadata = {
  ...publicMetadata,
  title: 'Contact Us — TablePilot',
  description: 'We\'d love to hear from you. Reach out for reservations, private events, or any questions.',
};

const contactInfo = [
  { icon: MapPinIcon, label: 'Address', value: '123 MG Road, Bangalore, Karnataka 560001', href: 'https://maps.google.com' },
  { icon: Phone, label: 'Phone', value: '+91 80 1234 5678', href: 'tel:+918012345678' },
  { icon: Mail, label: 'Email', value: 'hello@tablepilot.com', href: 'mailto:hello@tablepilot.com' },
  { icon: Clock, label: 'Hours', value: 'Daily 11:00 AM - 11:00 PM', href: null },
];

export default function PublicContactPage() {
  return (
    <PublicLayout>
      <div className="container py-8 md:py-12">
        <PageHeader
          title="Contact Us"
          description="We&apos;d love to hear from you. Reach out for reservations, private events, or any questions."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Contact', current: true },
          ]}
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card variant="elevated" padding="lg">
              <CardHeader>
                <CardTitle className="text-lg">Visit Us</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-secondary flex items-center justify-center">
                      <item.icon className="h-5 w-5 text-brand-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-tertiary">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-text-primary hover:text-brand-primary transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-text-primary">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card variant="elevated" padding="lg">
              <CardHeader>
                <CardTitle className="text-lg">Follow Us</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <a href="https://instagram.com" className="w-10 h-10 rounded-xl bg-bg-tertiary flex items-center justify-center text-text-secondary hover:bg-brand-secondary hover:text-brand-primary transition-colors" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.44-.645 1.44-1.44-.645-1.44-1.44-1.44z"/></svg>
                  </a>
                  <a href="https://facebook.com" className="w-10 h-10 rounded-xl bg-bg-tertiary flex items-center justify-center text-text-secondary hover:bg-brand-secondary hover:text-brand-primary transition-colors" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </a>
                  <a href="https://x.com" className="w-10 h-10 rounded-xl bg-bg-tertiary flex items-center justify-center text-text-secondary hover:bg-brand-secondary hover:text-brand-primary transition-colors" aria-label="X" target="_blank" rel="noopener noreferrer">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card variant="elevated" padding="lg">
              <CardHeader>
                <CardTitle className="text-lg">Send Us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Input label="First Name" placeholder="John" required />
                    <Input label="Last Name" placeholder="Doe" required />
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <Input label="Email" type="email" placeholder="john@example.com" required />
                    <Input label="Phone" type="tel" placeholder="+91 98765 43210" />
                  </div>
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Select
                      id="subject"
                      placeholder="Select a topic"
                      options={[
                        { value: 'reservation', label: 'Reservation Inquiry' },
                        { value: 'private-event', label: 'Private Event' },
                        { value: 'feedback', label: 'Feedback' },
                        { value: 'careers', label: 'Careers' },
                        { value: 'press', label: 'Press &amp; Media' },
                        { value: 'other', label: 'Other' },
                      ]}
                    />
                  </div>
                  <Textarea
                    label="Message"
                    placeholder="Tell us how we can help..."
                    rows={6}
                    required
                  />
                  <Button type="submit" className="w-full sm:w-auto">
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-8">
          <Card variant="elevated" padding="none" className="overflow-hidden">
            <div className="aspect-video bg-bg-tertiary flex items-center justify-center">
              <MapPin className="h-16 w-16 text-brand-primary/30" />
            </div>
            <CardContent className="p-4 text-center">
              <p className="text-text-secondary">Interactive map coming soon</p>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline text-sm mt-2 inline-block">
                Open in Google Maps &rarr;
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </PublicLayout>
  );
}