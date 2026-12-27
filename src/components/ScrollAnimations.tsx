import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  initCakeCraftTimeline,
  initCounterAnimation,
  initPizzaCraftTimeline,
  initRevealChildren,
} from '../animations/gsapAnimations';
import { SectionRuleTitle } from './BotanicalFiligree';

export function ScrollProgressBar() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH > 0) setWidth(Math.min(100, (window.scrollY / docH) * 100));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 h-1 bg-terracotta z-50 transition-[width] duration-75"
      style={{ width: `${width}%` }}
      aria-hidden="true"
    />
  );
}

export function PizzaCraftSection() {
  const scopeRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    return initPizzaCraftTimeline(scopeRef.current);
  }, []);

  return (
    <section
      ref={scopeRef}
      className="flex flex-col gap-gutter-lg overflow-x-clip"
      aria-labelledby="pizza-craft-heading"
    >
      <SectionRuleTitle title="From Dough to Table" />

      <div className="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg lg:p-gutter-xl shadow-botanical-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-terracotta uppercase tracking-wider">
            Scroll-Driven Baking Story
          </span>
          <h2
            id="pizza-craft-heading"
            className="font-headline text-headline-lg text-sage-dark text-balance"
          >
            Handcrafted Pizzas Baked Fresh
          </h2>
          <p className="text-body-md text-on-surface-variant text-pretty">
            Scroll through the sequence—dusted flour, soft dough, wooden rolling pin, golden
            crust, basil toppings, and our Margherita Pizza fresh from the oven.
          </p>
          <ol className="grid grid-cols-3 gap-2 text-label-sm font-label text-sage-dark">
            <li className="rounded-sm bg-surface-container-lowest px-2 py-1.5 border border-outline-variant">
              1. Flour &amp; Dough
            </li>
            <li className="rounded-sm bg-surface-container-lowest px-2 py-1.5 border border-outline-variant">
              2. Roll &amp; Top
            </li>
            <li className="rounded-sm bg-surface-container-lowest px-2 py-1.5 border border-outline-variant">
              3. Golden Bake
            </li>
          </ol>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg items-center">
          {/* Interactive Dough -> Crust -> Toppings Stage */}
          <div className="relative h-64 rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex items-center justify-center overflow-hidden shadow-botanical-sm">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <span className="pizza-flour absolute top-5 left-8 w-3 h-3 rounded-full bg-sage-light/80" />
              <span className="pizza-flour absolute top-11 right-10 w-2.5 h-2.5 rounded-full bg-outline-variant" />
              <span className="pizza-flour absolute bottom-9 left-10 w-2 h-2 rounded-full bg-sage-light" />
              <span className="pizza-flour absolute bottom-7 right-8 w-3.5 h-3.5 rounded-full bg-outline-variant/80" />
            </div>

            <div className="pizza-dough relative w-36 h-36 rounded-full bg-[#F1D8B5] border-[6px] border-[#C68A52]/70 flex items-center justify-center shadow-botanical-sm">
              <svg viewBox="0 0 120 120" className="pizza-sauce w-[84%] h-[84%]" aria-hidden="true">
                <circle cx="60" cy="60" r="56" fill="#B84A20" />
                <circle cx="60" cy="60" r="49" fill="#FBE8C0" opacity="0.94" />
                <path
                  d="M28 48 Q45 30 68 38 Q92 42 86 68 Q78 92 48 86 Q24 78 28 48Z"
                  fill="#FFF6DC"
                  opacity="0.88"
                />
              </svg>
              <span className="pizza-topping w-4 h-4 rounded-full bg-terracotta border border-white/70 absolute top-7 left-8" aria-hidden="true" />
              <span className="pizza-topping w-3.5 h-3.5 rounded-full bg-terracotta border border-white/70 absolute bottom-7 right-8" aria-hidden="true" />
              <span className="pizza-topping w-4 h-2.5 rounded-full bg-veg absolute top-1/2 left-6 -rotate-12" aria-hidden="true" />
              <span className="pizza-topping w-4 h-2.5 rounded-full bg-veg absolute bottom-8 left-1/2 rotate-12" aria-hidden="true" />
              <span className="pizza-topping w-3 h-3 rounded-full border-[2.5px] border-sage-dark absolute top-10 right-7" aria-hidden="true" />
            </div>

            <div
              className="pizza-rolling-pin pointer-events-none absolute top-1/2 -translate-y-1/2 w-44 h-4 rounded-full bg-sage-dark flex items-center justify-between shadow-botanical-md"
              aria-hidden="true"
            >
              <span className="w-5 h-3 rounded-full bg-terracotta -ml-3" />
              <span className="w-5 h-3 rounded-full bg-terracotta -mr-3" />
            </div>
          </div>

          {/* Final Reveal: Crisp Margherita Pizza Photo */}
          <div className="pizza-real-card rounded-xl overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-botanical-sm group">
            <div className="h-48 overflow-hidden">
              <img
                src="/assets/food/margherita-pizza.jpg"
                alt="Freshly baked Margherita Pizza served on wooden board"
                loading="lazy"
                decoding="async"
                className="editorial-photo"
              />
            </div>
            <div className="p-gutter-md border-t border-outline-variant/60">
              <p className="font-title text-title-md text-sage-dark">Margherita Pizza</p>
              <p className="text-body-sm text-terracotta font-label">Crisp basil &amp; mozzarella</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CakeCraftSection() {
  const scopeRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    return initCakeCraftTimeline(scopeRef.current);
  }, []);

  return (
    <section
      ref={scopeRef}
      className="flex flex-col gap-gutter-lg overflow-x-clip"
      aria-labelledby="cake-craft-heading"
    >
      <div className="rounded-xl bg-surface-container border border-outline-variant p-gutter-lg lg:p-gutter-xl shadow-botanical-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg items-center">
          {/* Interactive Layered Cake Stage */}
          <div className="relative h-64 rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col items-center justify-end overflow-hidden shadow-botanical-sm">
            <div className="flex items-end justify-center gap-3 mb-1">
              <span className="cake-decor w-3 h-3 rounded-full bg-sage-soft" aria-hidden="true" />
              <span className="cake-decor w-5 h-5 rounded-full bg-terracotta border-2 border-white shadow-sm" aria-hidden="true" />
              <span className="cake-decor w-3 h-3 rounded-full bg-sage-light border border-sage-dark/30" aria-hidden="true" />
            </div>

            <svg viewBox="0 0 160 22" className="cake-cream-frost w-36 h-5 -mb-1 z-10" aria-hidden="true">
              <path
                d="M4 18 Q4 4 20 8 Q34 0 48 8 Q62 0 78 8 Q92 0 108 8 Q122 0 138 8 Q154 4 156 18 Z"
                fill="#FFFFFF"
                stroke="#D6CFC3"
                strokeWidth="1.5"
              />
            </svg>

            <div className="cake-layer-top w-32 h-8 rounded-sm bg-[#F4E1C1] border border-[#D6CFC3] relative overflow-hidden">
              <div className="w-full h-2 bg-white/85" />
            </div>
            <div className="cake-layer-mid w-40 h-10 rounded-sm bg-sage-light border border-sage/40 mt-1 relative overflow-hidden">
              <div className="w-full h-2 bg-white/75" />
            </div>
            <div className="cake-layer-bottom w-48 h-11 rounded-sm bg-sage-dark border border-sage-dark mt-1 relative overflow-hidden">
              <div className="w-full h-2 bg-terracotta/55" />
            </div>
            <div className="cake-plate w-56 h-3 rounded-full bg-surface-container-low border border-outline-variant mt-1.5" />
          </div>

          <div className="cake-real-card rounded-xl overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-botanical-sm group">
            <div className="h-48 overflow-hidden">
              <img
                src="/assets/food/rasmalai-cake-slice.jpg"
                alt="Rasmalai Cake Slice garnished with pistachio and rose petals"
                loading="lazy"
                decoding="async"
                className="editorial-photo"
              />
            </div>
            <div className="p-gutter-md border-t border-outline-variant/60">
              <p className="font-title text-title-md text-sage-dark">Rasmalai Cake</p>
              <p className="text-body-sm text-terracotta font-label">Saffron &amp; pistachio</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-terracotta uppercase tracking-wider">
            Layered for Celebrations
          </span>
          <h2
            id="cake-craft-heading"
            className="font-headline text-headline-lg text-sage-dark text-balance"
          >
            Celebration Cakes &amp; Chilled Pastries
          </h2>
          <p className="text-body-md text-on-surface-variant text-pretty">
            Individual sponge layers, silky cream piping, and celebratory finishes crafted for
            birthdays, anniversaries, and sweet evenings in Kolhapur.
          </p>
          <Link
            to="/products?category=cakes"
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-sage-dark hover:text-terracotta transition-colors self-start"
          >
            Explore Cakes &amp; Pastries
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function RevealGroup({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return initRevealChildren(ref.current, '.reveal-item');
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function AnimatedStat({
  value,
  decimals = 0,
  className = '',
}: {
  value: number;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    return initCounterAnimation(ref.current, value, decimals);
  }, [value, decimals]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value.toFixed(decimals)}
    </span>
  );
}
