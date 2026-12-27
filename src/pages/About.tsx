import { Coffee, CreditCard, MapPin, ParkingCircle, ShoppingBag } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { RevealGroup } from '../components/ScrollAnimations';
import { SectionHeading } from '../components/SectionHeading';
import { ExternalLinkButton, LinkButton } from '../components/Button';

export function AboutPage() {
  return (
    <div>
      {/* Editorial Intro */}
      <section className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              Our Story · {BUSINESS.branch}, {BUSINESS.city}
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              {BUSINESS.tagline}
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Welcome to {BUSINESS.name} ({BUSINESS.marathiName}) in {BUSINESS.branch},{' '}
              {BUSINESS.city}—a neighbourhood destination near Janta Bazaar offering celebration
              cakes, pastries, and savoury bakery favourites for takeaway and delivery.
            </p>
            <p className="text-body-md text-on-surface-variant flex items-start gap-2">
              <MapPin className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
              <span>{BUSINESS.address}</span>
            </p>
            <div className="flex flex-wrap gap-gutter-md pt-gutter-xs">
              <LinkButton to="/products" variant="primary" size="md">
                Explore Our Products
              </LinkButton>
              <ExternalLinkButton href={BUSINESS.googleMapsUrl} variant="secondary" size="md">
                View on Google Maps
              </ExternalLinkButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-outline-variant shadow-cocoa-md bg-surface-container-lowest group">
              <div className="aspect-[16/9] overflow-hidden bg-vanilla">
                <img
                  src="/assets/bakery/storefront.jpg"
                  alt="Monginis Cake Shop Rajarampuri storefront showing signage"
                  loading="eager"
                  decoding="async"
                  className="photo-crop-clean"
                />
              </div>
              <p className="px-gutter-md py-gutter-sm text-body-sm text-on-surface-variant border-t border-outline-variant">
                Original storefront photograph from the supplied listing ({BUSINESS.rating.value} ★ ·{' '}
                {BUSINESS.rating.reviewCount} reviews).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Story & Atmosphere */}
      <section className="py-section-sm lg:py-section-lg bg-vanilla/60 border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <SectionHeading
            title="Warm Seating & Welcoming Ambience"
            description="Photographs included in the supplied reference PDF highlighting an inviting bakery entrance, seating space, and pastry counter."
          />

          <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <article className="reveal-item rounded-md overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-cocoa-sm group">
              <div className="aspect-[4/3] overflow-hidden bg-vanilla">
                <img
                  src="/assets/bakery/ambience-entrance.jpg"
                  alt="Bakery entrance at night from reference PDF"
                  loading="lazy"
                  decoding="async"
                  className="photo-crop-clean"
                />
              </div>
              <div className="p-gutter-md border-t border-outline-variant/60">
                <h3 className="font-title text-title-md text-on-surface">Welcoming Entrance</h3>
                <p className="text-body-sm text-on-surface-variant">
                  Ambience reference photo from PDF
                </p>
              </div>
            </article>

            <article className="reveal-item rounded-md overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-cocoa-sm group">
              <div className="aspect-[4/3] overflow-hidden bg-vanilla">
                <img
                  src="/assets/bakery/ambience-seating.jpg"
                  alt="Dine-in seating area from reference PDF"
                  loading="lazy"
                  decoding="async"
                  className="photo-crop-clean"
                />
              </div>
              <div className="p-gutter-md border-t border-outline-variant/60">
                <h3 className="font-title text-title-md text-on-surface">Dine-In Seating</h3>
                <p className="text-body-sm text-on-surface-variant">
                  Ambience reference photo from PDF
                </p>
              </div>
            </article>

            <article className="reveal-item rounded-md overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-cocoa-sm group">
              <div className="aspect-[4/3] overflow-hidden bg-vanilla">
                <img
                  src="/assets/pastries/pastry-display.jpg"
                  alt="Pastry display counter from reference PDF"
                  loading="lazy"
                  decoding="async"
                  className="photo-crop-clean"
                />
              </div>
              <div className="p-gutter-md border-t border-outline-variant/60">
                <h3 className="font-title text-title-md text-on-surface">Pastry &amp; Cake Counter</h3>
                <p className="text-body-sm text-on-surface-variant">
                  Display reference photo from PDF
                </p>
              </div>
            </article>
          </RevealGroup>
        </div>
      </section>

      {/* Services & Amenities */}
      <section className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="mb-gutter-xl">
            <SectionHeading
              eyebrow="Listing & Reference Details"
              title="Available Services & Amenities"
              description="Takeaway and delivery are verified on the Monginis listing. Additional attributes below are taken from Page 7 of the supplied PDF—please confirm in-store."
            />
          </div>

          <RevealGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            <div className="reveal-item bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-xs shadow-cocoa-sm">
              <ShoppingBag className="w-6 h-6 text-secondary" aria-hidden="true" />
              <h3 className="font-title text-title-md text-on-surface mt-1">Service Options</h3>
              <p className="text-body-md text-on-surface-variant">
                {BUSINESS.referenceAmenities.serviceOptions.join(', ')}.
              </p>
            </div>

            <div className="reveal-item bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-xs shadow-cocoa-sm">
              <Coffee className="w-6 h-6 text-secondary" aria-hidden="true" />
              <h3 className="font-title text-title-md text-on-surface mt-1">Offerings &amp; Planning</h3>
              <p className="text-body-md text-on-surface-variant">
                Coffee served alongside quick-visit bakery treats.
              </p>
            </div>

            <div className="reveal-item bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-xs shadow-cocoa-sm">
              <CreditCard className="w-6 h-6 text-secondary" aria-hidden="true" />
              <h3 className="font-title text-title-md text-on-surface mt-1">Payments</h3>
              <p className="text-body-md text-on-surface-variant">
                {BUSINESS.referenceAmenities.payments.join(', ')}.
              </p>
            </div>

            <div className="reveal-item bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-xs shadow-cocoa-sm">
              <ParkingCircle className="w-6 h-6 text-secondary" aria-hidden="true" />
              <h3 className="font-title text-title-md text-on-surface mt-1">Parking &amp; Ownership</h3>
              <p className="text-body-md text-on-surface-variant">
                {BUSINESS.referenceAmenities.parking.join(', ')}. {BUSINESS.referenceAmenities.ownership}.
              </p>
            </div>
          </RevealGroup>
        </div>
      </section>
    </div>
  );
}
