import { Link } from "wouter";
import { Building2, Mail, Phone, MapPin } from "lucide-react";

const quickLinks = [
  { href: "/news", label: "News" },
  { href: "/events", label: "Events" },
  { href: "/services", label: "Services" },
  { href: "/decisions", label: "Decisions" },
  { href: "/about", label: "About Us" },
  { href: "/complaint", label: "Submit Complaint" },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-8 w-8 text-primary" />
              <span className="text-xl font-semibold">Civic Portal</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Your gateway to civic services, news, events, and transparent governance. 
              We are committed to serving our community with excellence and integrity.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(" ", "-")}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>contact@civicportal.gov</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>123 Government Plaza<br />City Center, ST 12345</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              2024 Civic Portal. All rights reserved.
            </p>
            <Link 
              href="/admin" 
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-admin"
            >
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
