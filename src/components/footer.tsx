import { MapPin, Phone, Mail } from 'lucide-react';
import { Logo } from './logo';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-primary/90 text-primary-foreground" id="contact">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 md:col-span-1">
            <Logo />
            <p className="text-sm text-primary-foreground/80">
              Comprehensive digital solutions for secure business operations management.
            </p>
          </div>
          <div className="lg:ml-auto">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/" className="text-primary-foreground/80 hover:text-primary-foreground">Home</Link></li>
              <li><Link href="/#features" className="text-primary-foreground/80 hover:text-primary-foreground">Features</Link></li>
              <li><Link href="/#pricing" className="text-primary-foreground/80 hover:text-primary-foreground">Pricing</Link></li>
              <li><Link href="/#about" className="text-primary-foreground/80 hover:text-primary-foreground">About Us</Link></li>
            </ul>
          </div>
          <div className="lg:ml-auto">
            <h3 className="text-lg font-semibold">Services</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">Incident Reporting</Link></li>
              <li><Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">QR Patrol System</Link></li>
              <li><Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">Asset Management</Link></li>
              <li><Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">Security Surveys</Link></li>
            </ul>
          </div>
          <div className="lg:ml-auto">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="mt-1 h-4 w-4 flex-shrink-0" />
                <span className="text-primary-foreground/80">123 Business Ave, Suite 100</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span className="text-primary-foreground/80">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span className="text-primary-foreground/80">info@streamlinesecurityoperations.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/80">
          <p>&copy; {new Date().getFullYear()} StreamlineSecurityOperations. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
