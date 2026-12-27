import { Link } from 'react-router-dom';
import { ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS } from '../data/business';

export function Footer() {
  return (
    <footer className="bg-surface-container border-t border-outline-variant py-section-sm">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-title-lg">
                M
              </span>
              <div>
                <span className="block font-headline text-headline-sm text-on-surface leading-tight">
                  {BUSINESS.name}
                </span>
                <span className="block font-label text-label-sm text-secondary">
                  {BUSINESS.marathiName}
                </span>
              </div>
            </div>
            <p className="text-body-md text-on-surface-variant flex items-start gap-2 max-w-sm">
              <MapPin className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
              <span>{BUSINESS.address}</span>
            </p>
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:text-secondary transition-colors self-start"
            >
              Get Google Maps Directions
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-title text-title-md text-on-surface mb-1">Explore</span>
            <Link to="/" className="text-body-md text-on-surface-variant hover:text-on-surface py-0.5">
              Home
            </Link>
            <Link to="/about" className="text-body-md text-on-surface-variant hover:text-on-surface py-0.5">
              About Us
            </Link>
            <Link to="/menu" className="text-body-md text-on-surface-variant hover:text-on-surface py-0.5">
              Menu
            </Link>
            <Link to="/products" className="text-body-md text-on-surface-variant hover:text-on-surface py-0.5">
              Our Products
            </Link>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-title text-title-md text-on-surface mb-1">Visit &amp; Info</span>
            <Link to="/gallery" className="text-body-md text-on-surface-variant hover:text-on-surface py-0.5">
              Gallery
            </Link>
            <Link to="/reviews" className="text-body-md text-on-surface-variant hover:text-on-surface py-0.5">
              Reviews
            </Link>
            <Link to="/contact" className="text-body-md text-on-surface-variant hover:text-on-surface py-0.5">
              Contact
            </Link>
            <p className="text-body-sm text-on-surface-variant mt-gutter-xs tabular-nums">
              {BUSINESS.priceRange} · {BUSINESS.rating.value} ★ ({BUSINESS.rating.reviewCount} reviews)
            </p>
            <p className="text-body-sm text-on-surface-variant">
              {BUSINESS.openingHoursNote}
            </p>
          </div>
        </div>

        <div className="mt-gutter-xl pt-gutter-md border-t border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm text-body-sm text-on-surface-variant">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}, {BUSINESS.branch}, {BUSINESS.city}.
          </p>
          <p>Takeaway · Delivery · Real bakery photographs from supplied PDF</p>
        </div>
      </div>
    </footer>
  );
}
