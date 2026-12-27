import { useEffect, useRef } from 'react';
import { ArrowRight, Coffee, Heart, Leaf, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS } from '../data/business';
import { initHeroAnimations } from '../animations/gsapAnimations';
import { FiligreeBottomRight, FiligreeTopLeft, HeroWaveDivider } from './BotanicalFiligree';
import { LinkButton } from './Button';
import { Navbar } from './Navbar';

export function Hero() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return initHeroAnimations(sectionRef.current);
  }, []);

  return (
    <div ref={sectionRef} className="relative overflow-hidden bg-surface">
      {/* Diagonal Sage Backdrop on right (desktop) */}
      <div
        aria-hidden="true"
        className="hero-parallax-layer pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[46%] bg-sage-soft/45"
        style={{ clipPath: 'polygon(22% 0, 100% 0, 100% 100%, 0% 100%)' }}
      />

      <Navbar overlay />

      <section id="top" className="relative z-10 max-w-7xl mx-auto px-page-margin pt-gutter-md pb-section-lg">
        {/* Top-Left Botanical Corner Filigree */}
        <FiligreeTopLeft className="hidden md:block absolute -top-2 left-2 w-48 h-48 float-leaf" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Hero Copy Column */}
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg md:pl-gutter-xl pt-gutter-md">
            <span className="hero-stagger inline-flex items-center gap-gutter-xs rounded-full bg-primary-container px-gutter-md py-1.5 font-label text-label-md text-on-primary-container tabular-nums shadow-botanical-sm">
              <Star className="w-4 h-4 fill-terracotta text-terracotta shrink-0" aria-hidden="true" />
              {BUSINESS.rating.value} ★ ({BUSINESS.rating.reviewCount} Reviews) · Rajarampuri 1st Ln
            </span>

            <h1 className="hero-stagger font-display text-display-lg-mobile lg:text-display-lg text-sage-dark text-balance">
              Every Celebration Deserves Something Sweet.
            </h1>

            <p className="hero-stagger font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Freshly baked celebration cakes, layered pastries, handcrafted café pizzas, and warm
              bakery snacks—made for Kolhapur’s everyday cravings and milestone moments.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-gutter-md">
              <LinkButton to="/menu" variant="outline-terracotta" size="lg">
                Explore Menu
              </LinkButton>
              <Link
                to="/contact"
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-sage-dark hover:text-terracotta transition-colors px-gutter-sm py-2.5"
              >
                <span>Visit &amp; Directions</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* 3 Circular Feature Badges */}
            <div className="hero-stagger flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-10 h-10 rounded-full bg-sage-light/70 border border-sage-dark/20 flex items-center justify-center text-sage-dark">
                  <Leaf className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-label text-label-md text-on-surface">Freshly Baked</span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span className="w-10 h-10 rounded-full bg-sage-light/70 border border-sage-dark/20 flex items-center justify-center text-sage-dark">
                  <Heart className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-label text-label-md text-on-surface">Custom Cakes</span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span className="w-10 h-10 rounded-full bg-sage-light/70 border border-sage-dark/20 flex items-center justify-center text-sage-dark">
                  <Coffee className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-label text-label-md text-on-surface">Café &amp; Dine-In</span>
              </div>
            </div>
          </div>

          {/* Hero Organic Wave-Cut Cake Photography Frame */}
          <div className="lg:col-span-6 relative">
            <div className="hero-media-card relative bg-surface-container-lowest p-gutter-sm hero-organic-mask shadow-botanical-lg border border-outline-variant/60 overflow-hidden group">
              <img
                src="/assets/food/special-cake.jpg"
                alt="Two-tier celebration cake with fresh berries and dark chocolate curls"
                loading="eager"
                decoding="async"
                className="w-full h-[360px] lg:h-[460px] object-cover hero-organic-mask editorial-photo"
              />
            </div>

            <FiligreeBottomRight className="hidden md:block absolute -bottom-8 -right-6 w-44 h-44" />
          </div>
        </div>
      </section>

      <HeroWaveDivider />
    </div>
  );
}
