import { Link } from 'react-router-dom';
import { ArrowRight, Coffee, CreditCard, ExternalLink, MapPin, Star, Store } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { FEATURED_CATEGORIES, REFERENCE_PDF_REVIEWS } from '../data/products';
import { Hero } from '../components/Hero';
import {
  AnimatedStat,
  CakeCraftSection,
  PizzaCraftSection,
  RevealGroup,
} from '../components/ScrollAnimations';
import { ReviewCard } from '../components/ReviewCard';
import { SectionHeading } from '../components/SectionHeading';
import { ExternalLinkButton, LinkButton } from '../components/Button';

export function HomePage() {
  return (
    <div>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Baking Atmosphere & Story Preview */}
      <section className="py-section-sm lg:py-section-lg bg-vanilla/60 border-y border-outline-variant">
        <RevealGroup className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-start">
            <div className="reveal-item rounded-lg overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-cocoa-sm group">
              <div className="aspect-[16/10] sm:aspect-[4/3] overflow-hidden bg-vanilla">
                <img
                  src="/assets/bakery/storefront.jpg"
                  alt="Monginis Cake Shop Rajarampuri storefront signboard"
                  loading="lazy"
                  decoding="async"
                  className="photo-crop-clean"
                />
              </div>
              <p className="px-3 py-2 text-body-sm text-on-surface-variant">
                Rajarampuri storefront
              </p>
            </div>
            <div className="reveal-item rounded-lg overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-cocoa-sm sm:mt-gutter-lg group">
              <div className="aspect-[16/10] sm:aspect-[4/3] overflow-hidden bg-vanilla">
                <img
                  src="/assets/bakery/ambience-seating.jpg"
                  alt="Warm dine-in seating area from supplied PDF"
                  loading="lazy"
                  decoding="async"
                  className="photo-crop-clean"
                />
              </div>
              <p className="px-3 py-2 text-body-sm text-on-surface-variant">
                Ambience preview (reference PDF)
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-md reveal-item">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              Rajarampuri · 1st Lane
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              A Neighbourhood Stop for Sweet Celebrations &amp; Savoury Cravings
            </h2>
            <p className="text-body-lg text-on-surface-variant text-pretty">
              Located near Janta Bazaar in Mahalaxminagar, Rajarampuri, Monginis Cake Shop offers
              takeaway and delivery alongside celebration cakes, pastries, and savoury favourites
              at around {BUSINESS.priceRange}.
            </p>
            <div>
              <Link
                to="/about"
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-secondary transition-colors"
              >
                Read Our Story
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </RevealGroup>
      </section>

      {/* 3. Scroll-driven Food-Making Sequence (Flour → Dough → Pin → Base → Toppings → Real Photo) */}
      <PizzaCraftSection />

      {/* 4. Scroll-driven Cake-Making Sequence (Layers → Cream → Decor → Real Photo) */}
      <CakeCraftSection />

      {/* 5. Featured Categories Grid */}
      <section className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="mb-gutter-xl">
            <SectionHeading
              eyebrow="Curated Highlights"
              title="Featured Categories"
              rightSlot={
                <Link
                  to="/products"
                  className="font-label text-label-lg text-primary hover:text-secondary inline-flex items-center gap-gutter-xs transition-colors"
                >
                  View Full Catalogue
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              }
            />
          </div>

          <RevealGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {FEATURED_CATEGORIES.map((cat) => (
              <Link
                key={cat.title}
                to={`/products?category=${cat.id}`}
                className="reveal-item group bg-surface-container-lowest rounded-md border border-outline-variant overflow-hidden shadow-cocoa-sm hover:shadow-cocoa-md transition-all duration-card-hover hover:-translate-y-1 flex flex-col h-full"
              >
                <div className="patisserie-frame p-4 flex items-center justify-center">
                  <div className="w-44 h-44 rounded-md overflow-hidden bg-vanilla border-2 border-white shadow-cocoa-sm">
                    <img
                      src={cat.image}
                      alt={cat.alt}
                      loading="lazy"
                      decoding="async"
                      className={cat.needsThumbnailCrop ? 'photo-crop-square' : 'photo-crop-clean'}
                    />
                  </div>
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs border-t border-outline-variant/60 mt-auto">
                  <h3 className="font-title text-title-lg text-on-surface">{cat.title}</h3>
                  <p className="text-body-md text-on-surface-variant">{cat.subtitle}</p>
                </div>
              </Link>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* 6. Why Choose Us (3 Feature Blocks) */}
      <section className="py-section-sm bg-vanilla/70 border-y border-outline-variant">
        <RevealGroup className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <div className="reveal-item bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm shadow-cocoa-sm">
            <Store className="w-7 h-7 text-secondary" aria-hidden="true" />
            <h3 className="font-title text-title-lg text-on-surface">Takeaway &amp; Delivery</h3>
            <p className="text-body-md text-on-surface-variant">
              Verified takeaway and delivery options right near Janta Bazaar in Rajarampuri.
            </p>
          </div>
          <div className="reveal-item bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm shadow-cocoa-sm">
            <Coffee className="w-7 h-7 text-secondary" aria-hidden="true" />
            <h3 className="font-title text-title-lg text-on-surface">Cakes, Pastries &amp; Café Plates</h3>
            <p className="text-body-md text-on-surface-variant">
              Pair celebration cakes and pastries with pizzas, sandwiches, soups, salads, and
              pastas from the reference menu.
            </p>
          </div>
          <div className="reveal-item bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm shadow-cocoa-sm">
            <CreditCard className="w-7 h-7 text-secondary" aria-hidden="true" />
            <h3 className="font-title text-title-lg text-on-surface">Approachable Pricing</h3>
            <p className="text-body-md text-on-surface-variant tabular-nums">
              Listed price indication of {BUSINESS.priceRange} with easy access along 1st Lane.
            </p>
          </div>
        </RevealGroup>
      </section>

      {/* 7. Customer Reviews & Verified Rating */}
      <section className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="mb-gutter-xl">
            <SectionHeading
              eyebrow="Verified Listing Rating"
              title="Loved by Kolhapur"
              rightSlot={
                <div className="inline-flex items-center gap-gutter-sm rounded-full bg-vanilla px-gutter-lg py-2 border border-outline-variant shadow-cocoa-sm">
                  <Star className="w-5 h-5 fill-secondary text-secondary" aria-hidden="true" />
                  <AnimatedStat
                    value={BUSINESS.rating.value}
                    decimals={1}
                    className="font-title text-title-lg text-on-surface"
                  />
                  <span className="text-body-md text-on-surface-variant tabular-nums">
                    (<AnimatedStat value={BUSINESS.rating.reviewCount} decimals={0} /> Google Reviews)
                  </span>
                </div>
              }
            />
          </div>

          <RevealGroup className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {REFERENCE_PDF_REVIEWS.map((review) => (
              <ReviewCard key={review.id} review={review} variant="compact" />
            ))}
          </RevealGroup>

          <p className="mt-gutter-md text-body-sm text-on-surface-variant">
            Note: The rating shown above (<strong className="text-on-surface">4.4 ★ / 172 reviews</strong>)
            belongs strictly to the Monginis Cake Shop, Rajarampuri listing. Sample review cards
            come from the supplied PDF and should be cross-checked on the live Google listing.
          </p>
        </div>
      </section>

      {/* 8. Location & Final CTA */}
      <section className="py-section-sm lg:py-section-lg bg-primary text-on-primary">
        <RevealGroup className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md reveal-item">
            <span className="font-label text-label-md text-secondary-container uppercase tracking-wider">
              Visit Us in Kolhapur
            </span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-primary text-balance">
              Celebrate Your Next Moment With Us
            </h2>
            <p className="text-body-lg text-vanilla text-pretty flex items-start gap-2">
              <MapPin className="w-5 h-5 text-secondary-container shrink-0 mt-1" aria-hidden="true" />
              <span>{BUSINESS.address}</span>
            </p>
            <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
              <LinkButton to="/menu" variant="cream" size="md">
                Explore Menu
              </LinkButton>
              <LinkButton to="/contact" variant="outline-light" size="md">
                Contact &amp; Directions
              </LinkButton>
            </div>
          </div>

          <div className="lg:col-span-5 reveal-item">
            <div className="rounded-xl overflow-hidden border border-caramel/40 bg-on-primary-container shadow-cocoa-lg">
              <div className="aspect-[16/10] overflow-hidden bg-on-primary-container/50">
                <img
                  src="/assets/bakery/ambience-entrance.jpg"
                  alt="Bakery evening entrance from reference PDF"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-gutter-md flex items-center justify-between gap-gutter-sm">
                <span className="text-body-sm text-vanilla">1st Lane, near Janta Bazaar</span>
                <ExternalLinkButton
                  href={BUSINESS.googleMapsUrl}
                  variant="cream"
                  size="sm"
                  className="!py-1.5"
                >
                  Directions
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </ExternalLinkButton>
              </div>
            </div>
          </div>
        </RevealGroup>
      </section>
    </div>
  );
}
