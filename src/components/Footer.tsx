import { Link } from 'react-router-dom';
import { Camera, Navigation, UtensilsCrossed } from 'lucide-react';
import { BUSINESS } from '../data/business';

export function Footer() {
  return (
    <footer className="bg-sage text-white py-gutter-md px-page-margin mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <a
            href={BUSINESS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Directions on Google Maps"
            className="w-9 h-9 rounded-sm bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
          </a>
          <Link
            to="/menu"
            aria-label="Explore Menu"
            className="w-9 h-9 rounded-sm bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
          >
            <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/gallery"
            aria-label="Visual Gallery"
            className="w-9 h-9 rounded-sm bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
          >
            <Camera className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <p className="font-body text-body-sm text-white/90 text-center sm:text-right">
          {BUSINESS.name} · {BUSINESS.shortAddress} · {BUSINESS.rating.value} ★ (
          {BUSINESS.rating.reviewCount} Reviews)
        </p>
      </div>
    </footer>
  );
}
