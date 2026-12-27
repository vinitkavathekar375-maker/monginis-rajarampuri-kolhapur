import { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { initHeroAnimations } from '../animations/gsapAnimations';
import { LinkButton } from './Button';

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    return initHeroAnimations(sectionRef.current);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-section-sm lg:py-section-lg bg-surface cream-dots-bg"
    >
      {/* Floating decorative CSS bakery shapes */}
      <div
        className="hero-parallax-layer pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <span className="float-crumb absolute top-14 left-8 sm:left-14 w-3 h-3 rounded-full bg-caramel/45" />
        <span className="float-star absolute top-24 right-[38%] w-4 h-4 rounded-sm rotate-45 bg-strawberry-pink/55" />
        <span className="float-crumb-delay absolute bottom-20 left-1/4 w-2.5 h-2.5 rounded-full bg-soft-peach" />
        <span className="float-star absolute bottom-12 right-12 w-3.5 h-3.5 rounded-full bg-caramel/35" />
        <span className="float-crumb absolute top-1/2 left-[4%] w-2 h-2 rounded-full bg-strawberry-pink/40" />
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-soft-peach/30 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-vanilla/90 blur-2xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left editorial copy */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="hero-stagger inline-flex items-center gap-gutter-xs self-start rounded-full bg-vanilla px-gutter-md py-1.5 border border-outline-variant shadow-cocoa-sm">
            <Star className="w-4 h-4 fill-secondary text-secondary shrink-0" aria-hidden="true" />
            <span className="font-label text-label-md text-on-surface tabular-nums">
              {BUSINESS.rating.value} ★ ({BUSINESS.rating.reviewCount} Reviews) · {BUSINESS.branch},{' '}
              {BUSINESS.city}
            </span>
          </div>

          <h1 className="hero-stagger font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
            Every Celebration Deserves Something Sweet.
          </h1>

          <p className="hero-stagger font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Discover delightful cakes, delicious treats and bakery favourites made to make every
            moment special.
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <LinkButton to="/menu" variant="primary" size="lg" className="w-full sm:w-auto">
              Explore Our Menu
            </LinkButton>
            <LinkButton to="/about" variant="secondary" size="lg" className="w-full sm:w-auto">
              Discover Our Story
            </LinkButton>
          </div>
        </div>

        {/* Right hero media — real PDF cake photo framed cleanly to keep resolution crisp */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="hero-media-card relative w-full max-w-md rounded-xl overflow-hidden border border-outline-variant shadow-cocoa-md bg-surface-container-lowest">
            {/* Editorial patisserie showcase framing so compact PDF photograph stays sharp & balanced */}
            <div className="relative patisserie-frame p-6 sm:p-8 flex flex-col items-center justify-center overflow-hidden">
              {/* Subtle CSS decorative halo & dashed pastry ring */}
              <div
                className="pointer-events-none absolute inset-4 rounded-xl border border-dashed border-caramel/40"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -top-6 -right-6 w-24 h-24 rounded-full bg-strawberry-pink/25"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-soft-peach/45"
                aria-hidden="true"
              />

              <div className="relative z-10 w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-white shadow-cocoa-md bg-vanilla group">
                <img
                  src="/assets/cakes/special-cake.jpg"
                  alt="Special chocolate celebration cake with white cream roses from Monginis Cake Shop"
                  loading="eager"
                  decoding="async"
                  className="photo-crop-square"
                />
              </div>

              <div className="relative z-10 mt-4 flex items-center gap-2 text-label-sm font-label text-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-caramel" aria-hidden="true" />
                <span>Original Cake Photo · Rajarampuri</span>
                <span className="w-1.5 h-1.5 rounded-full bg-caramel" aria-hidden="true" />
              </div>
            </div>

            <div className="p-gutter-md bg-surface-container-lowest border-t border-outline-variant flex items-center justify-between gap-gutter-md">
              <div>
                <p className="font-title text-title-md text-on-surface">{BUSINESS.name}</p>
                <p className="text-body-sm text-on-surface-variant tabular-nums">
                  Takeaway · Delivery · ₹200–400
                </p>
              </div>
              <span className="rounded-full bg-secondary-container text-on-secondary-container px-gutter-md py-1 font-label text-label-md shrink-0">
                Opens 10 AM Sun
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
