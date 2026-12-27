import { Coffee, CreditCard, ParkingCircle, ShoppingBag, Store } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { FiligreeTopLeft, SectionRuleTitle } from '../components/BotanicalFiligree';
import { RevealGroup } from '../components/ScrollAnimations';
import { LinkButton } from '../components/Button';

export function AboutPage() {
  return (
    <div>
      {/* Diagonal Sage Intro Hero */}
      <div className="relative overflow-hidden bg-surface">
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[44%] bg-sage-soft/45"
          style={{ clipPath: 'polygon(22% 0, 100% 0, 100% 100%, 0% 100%)' }}
        />

        <section className="relative z-10 max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-section-sm">
          <FiligreeTopLeft className="hidden md:block absolute -top-2 left-2 w-40 h-40" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md md:pl-gutter-xl">
              <span className="inline-flex items-center gap-gutter-xs rounded-full bg-primary-container px-gutter-md py-1.5 font-label text-label-md text-on-primary-container">
                <Store className="w-4 h-4" aria-hidden="true" />
                Our Story &amp; Ambience
              </span>
              <h1 className="font-display text-display-md-mobile lg:text-display-md text-sage-dark text-balance">
                {BUSINESS.tagline}
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                Located on Rajarampuri 1st Lane near Janta Bazaar, {BUSINESS.name} (
                {BUSINESS.marathiName}) brings together celebration cakes, chilled pastry counters,
                and takeaway/delivery favourites for families and friends across Kolhapur.
              </p>
              <LinkButton to="/contact" variant="outline-terracotta" size="lg">
                Visit Our Shop
              </LinkButton>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-surface-container-lowest p-gutter-sm hero-organic-mask shadow-botanical-lg border border-outline-variant/60 overflow-hidden">
                <img
                  src="/assets/bakery/storefront.jpg"
                  alt="Monginis Cake Shop Rajarampuri storefront signboard"
                  loading="eager"
                  decoding="async"
                  className="w-full h-[300px] lg:h-[380px] object-cover hero-organic-mask"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="max-w-7xl w-full mx-auto px-page-margin py-section-sm flex flex-col gap-section-sm">
        {/* Sage 3-Circle Ambience Showcase (Real Store/Ambience Photos!) */}
        <section className="rounded-xl bg-sage text-on-primary p-gutter-lg sm:p-gutter-xl shadow-botanical-md">
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-display text-headline-lg text-white">
                  Warm Seating &amp; Welcoming Ambience
                </h2>
                <p className="font-body text-body-md text-white/90 max-w-prose">
                  Original bakery &amp; ambience photographs accompanying our Rajarampuri shop
                  listing.
                </p>
              </div>
              <LinkButton to="/gallery" variant="outline-light" size="md" className="shrink-0">
                Explore Gallery
              </LinkButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/25">
              <div className="flex flex-col items-center text-center gap-gutter-sm px-gutter-md py-gutter-sm">
                <div className="w-44 h-44 rounded-full bg-surface-container-lowest p-1.5 shadow-botanical-lg border-4 border-sage-light/60 overflow-hidden">
                  <img
                    src="/assets/bakery/ambience-entrance.jpg"
                    alt="Welcoming bakery evening entrance"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <h3 className="font-headline text-headline-sm text-white pt-gutter-xs">
                  Welcoming Entrance
                </h3>
                <p className="font-body text-body-sm text-white/85">
                  Easy street-level access off Rajarampuri 1st Lane.
                </p>
              </div>

              <div className="flex flex-col items-center text-center gap-gutter-sm px-gutter-md py-gutter-sm">
                <div className="w-44 h-44 rounded-full bg-surface-container-lowest p-1.5 shadow-botanical-lg border-4 border-sage-light/60 overflow-hidden">
                  <img
                    src="/assets/bakery/ambience-seating.jpg"
                    alt="Dine-in seating area"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <h3 className="font-headline text-headline-sm text-white pt-gutter-xs">
                  Dine-In Seating
                </h3>
                <p className="font-body text-body-sm text-white/85">
                  Relaxed tables for coffee, pastries, and warm café plates.
                </p>
              </div>

              <div className="flex flex-col items-center text-center gap-gutter-sm px-gutter-md py-gutter-sm">
                <div className="w-44 h-44 rounded-full bg-surface-container-lowest p-1.5 shadow-botanical-lg border-4 border-sage-light/60 overflow-hidden">
                  <img
                    src="/assets/pastries/pastry-display.jpg"
                    alt="Chilled pastry and cake display counter"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <h3 className="font-headline text-headline-sm text-white pt-gutter-xs">
                  Pastry &amp; Cake Counter
                </h3>
                <p className="font-body text-body-sm text-white/85">
                  Freshly stocked celebration cakes and chilled slices.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Card Service & Amenities Row */}
        <section aria-label="Services and amenities" className="flex flex-col gap-gutter-lg">
          <SectionRuleTitle title="Services & Amenities" />

          <RevealGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <article className="reveal-item rounded-md bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm shadow-botanical-sm">
              <span className="w-8 h-8 rounded-full border border-sage-dark/40 flex items-center justify-center text-sage-dark">
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              </span>
              <h3 className="font-title text-title-md text-sage-dark">Service Options</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {BUSINESS.referenceAmenities.serviceOptions.join(', ')}.
              </p>
            </article>

            <article className="reveal-item rounded-md bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm shadow-botanical-sm">
              <span className="w-8 h-8 rounded-full border border-sage-dark/40 flex items-center justify-center text-sage-dark">
                <Coffee className="w-4 h-4" aria-hidden="true" />
              </span>
              <h3 className="font-title text-title-md text-sage-dark">Offerings</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Coffee, quick bites, celebration cakes &amp; hot snacks.
              </p>
            </article>

            <article className="reveal-item rounded-md bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm shadow-botanical-sm">
              <span className="w-8 h-8 rounded-full border border-sage-dark/40 flex items-center justify-center text-sage-dark">
                <CreditCard className="w-4 h-4" aria-hidden="true" />
              </span>
              <h3 className="font-title text-title-md text-sage-dark">Payments</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {BUSINESS.referenceAmenities.payments.join(', ')}.
              </p>
            </article>

            <article className="reveal-item rounded-md bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm shadow-botanical-sm">
              <span className="w-8 h-8 rounded-full border border-sage-dark/40 flex items-center justify-center text-sage-dark">
                <ParkingCircle className="w-4 h-4" aria-hidden="true" />
              </span>
              <h3 className="font-title text-title-md text-sage-dark">Visit &amp; Parking</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {BUSINESS.referenceAmenities.parking.join(', ')}. {BUSINESS.referenceAmenities.ownership}.
              </p>
            </article>
          </RevealGroup>
        </section>
      </div>
    </div>
  );
}
