import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  initCakeCraftTimeline,
  initCounterAnimation,
  initPizzaCraftTimeline,
  initRevealChildren,
} from '../animations/gsapAnimations';

export function ScrollProgressBar() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH > 0) {
        setWidth(Math.min(100, (window.scrollY / docH) * 100));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 h-1 bg-caramel z-50 transition-[width] duration-75"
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
      className="py-section-sm lg:py-section-lg bg-surface overflow-x-clip"
      aria-labelledby="pizza-craft-heading"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider">
            From Dough to Table
          </span>
          <h2
            id="pizza-craft-heading"
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance"
          >
            Handcrafted Pizzas &amp; Bakery Snacks
          </h2>
          <p className="text-body-md text-on-surface-variant text-pretty">
            Scroll to watch the craft unfold—dusted flour, rolled dough, crisp pizza base,
            fresh toppings, and the real Margherita Pizza served at the bakery.
          </p>
          <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
            <span className="rounded-full bg-vanilla px-gutter-md py-1 font-label text-label-md text-on-surface border border-outline-variant/60">
              Margherita Pizza
            </span>
            <span className="rounded-full bg-vanilla px-gutter-md py-1 font-label text-label-md text-on-surface border border-outline-variant/60">
              Pesto Pizza
            </span>
            <span className="rounded-full bg-vanilla px-gutter-md py-1 font-label text-label-md text-on-surface border border-outline-variant/60">
              Indian Tikka Pizza
            </span>
          </div>
          <ol className="grid grid-cols-3 gap-2 pt-gutter-xs text-label-sm font-label text-on-surface-variant">
            <li className="rounded-sm bg-surface-container-low px-2 py-1.5 border border-outline-variant/50">
              1. Flour &amp; Dough
            </li>
            <li className="rounded-sm bg-surface-container-low px-2 py-1.5 border border-outline-variant/50">
              2. Roll &amp; Top
            </li>
            <li className="rounded-sm bg-surface-container-low px-2 py-1.5 border border-outline-variant/50">
              3. Real Bake
            </li>
          </ol>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg items-center">
          {/* Interactive Scroll-Driven SVG/CSS Pizza-Making Stage */}
          <div className="relative h-72 rounded-xl bg-vanilla border border-outline-variant p-gutter-lg flex items-center justify-center overflow-hidden shadow-cocoa-sm">
            {/* Flour particles */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <span className="pizza-flour absolute top-6 left-8 w-3 h-3 rounded-full bg-white/90" />
              <span className="pizza-flour absolute top-12 right-12 w-2.5 h-2.5 rounded-full bg-white/85" />
              <span className="pizza-flour absolute bottom-10 left-12 w-2 h-2 rounded-full bg-white/80" />
              <span className="pizza-flour absolute bottom-8 right-9 w-4 h-4 rounded-full bg-white/75" />
              <span className="pizza-flour absolute top-24 left-6 w-1.5 h-1.5 rounded-full bg-white/90" />
              <span className="pizza-flour absolute bottom-20 right-6 w-2 h-2 rounded-full bg-white/85" />
            </div>

            {/* Dough -> Crust -> Sauce -> Toppings */}
            <div className="pizza-dough relative w-40 h-40 rounded-full bg-soft-peach border-[6px] border-caramel/60 flex items-center justify-center shadow-cocoa-sm">
              {/* Sauce & melted cheese SVG */}
              <svg
                viewBox="0 0 120 120"
                className="pizza-sauce w-[84%] h-[84%]"
                aria-hidden="true"
              >
                <circle cx="60" cy="60" r="56" fill="#B6402A" />
                <circle cx="60" cy="60" r="49" fill="#FBE5B2" opacity="0.92" />
                <path
                  d="M28 48 Q45 30 68 38 Q92 42 86 68 Q78 92 48 86 Q24 78 28 48Z"
                  fill="#FFF3D2"
                  opacity="0.85"
                />
              </svg>

              {/* Toppings */}
              <span
                className="pizza-topping w-5 h-5 rounded-full bg-[#B9302C] border border-white/60 absolute top-7 left-9"
                aria-hidden="true"
              />
              <span
                className="pizza-topping w-4 h-4 rounded-full bg-[#B9302C] border border-white/60 absolute bottom-8 right-10"
                aria-hidden="true"
              />
              <span
                className="pizza-topping w-4 h-4 rounded-full bg-[#B9302C] border border-white/60 absolute top-11 right-8"
                aria-hidden="true"
              />
              <span
                className="pizza-topping w-4 h-2.5 rounded-full bg-veg absolute top-1/2 left-7 -rotate-12"
                aria-hidden="true"
              />
              <span
                className="pizza-topping w-4 h-2.5 rounded-full bg-veg absolute bottom-9 left-1/2 rotate-12"
                aria-hidden="true"
              />
              <span
                className="pizza-topping w-3 h-3 rounded-full border-[3px] border-primary absolute top-1/2 right-9"
                aria-hidden="true"
              />
            </div>

            {/* Rolling Pin */}
            <div
              className="pizza-rolling-pin pointer-events-none absolute top-1/2 -translate-y-1/2 w-48 h-5 rounded-full bg-primary flex items-center justify-between px-0.5 shadow-cocoa-md"
              aria-hidden="true"
            >
              <span className="w-5 h-3.5 rounded-full bg-caramel -ml-3 border border-primary/40" />
              <span className="w-5 h-3.5 rounded-full bg-caramel -mr-3 border border-primary/40" />
            </div>

            <span className="absolute bottom-2.5 right-3 font-label text-label-sm text-on-surface-variant">
              Scroll-driven craft
            </span>
          </div>

          {/* Final Reveal: Actual Margherita Pizza Photograph */}
          <div className="pizza-real-card rounded-xl overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-cocoa-sm group">
            <div className="patisserie-frame p-4 flex items-center justify-center">
              <div className="w-44 h-44 rounded-lg overflow-hidden border-2 border-white shadow-cocoa-sm bg-vanilla">
                <img
                  src="/assets/pizzas/margherita-pizza.jpg"
                  alt="Margherita Pizza served on wooden board from the supplied bakery PDF"
                  loading="lazy"
                  decoding="async"
                  className="photo-crop-square"
                />
              </div>
            </div>
            <div className="p-gutter-md border-t border-outline-variant/60">
              <p className="font-title text-title-md text-on-surface">Margherita Pizza</p>
              <p className="text-body-sm text-on-surface-variant">
                Original product photo from supplied PDF
              </p>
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
      className="py-section-sm lg:py-section-lg bg-surface-container-low border-y border-outline-variant overflow-x-clip"
      aria-labelledby="cake-craft-heading"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg items-center">
          {/* Interactive Scroll-Driven SVG/CSS Cake-Making Stage */}
          <div className="relative h-72 rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col items-center justify-end overflow-hidden shadow-cocoa-sm">
            {/* Decorative sparkles & cherries */}
            <div className="flex items-end justify-center gap-3 mb-1">
              <span
                className="cake-decor w-3 h-3 rounded-full bg-caramel"
                aria-hidden="true"
              />
              <span
                className="cake-decor w-5 h-5 rounded-full bg-strawberry-pink border-2 border-tertiary"
                aria-hidden="true"
              />
              <span
                className="cake-decor w-3 h-3 rounded-full bg-soft-peach border border-caramel/60"
                aria-hidden="true"
              />
            </div>

            {/* Whipped cream scallops */}
            <svg
              viewBox="0 0 160 22"
              className="cake-cream-frost w-36 h-5 -mb-1 z-10"
              aria-hidden="true"
            >
              <path
                d="M4 18 Q4 4 20 8 Q34 0 48 8 Q62 0 78 8 Q92 0 108 8 Q122 0 138 8 Q154 4 156 18 Z"
                fill="#FFFFFF"
                stroke="#D5C3BC"
                strokeWidth="1.5"
              />
            </svg>

            {/* Top sponge layer */}
            <div className="cake-layer-top w-32 h-9 rounded-sm bg-soft-peach border border-caramel/50 relative overflow-hidden">
              <div className="w-full h-2 bg-white/80" />
            </div>

            {/* Middle caramel layer */}
            <div className="cake-layer-mid w-40 h-11 rounded-sm bg-caramel/80 border border-primary/30 mt-1 relative overflow-hidden">
              <div className="w-full h-2 bg-strawberry-pink/70" />
            </div>

            {/* Bottom chocolate layer */}
            <div className="cake-layer-bottom w-48 h-12 rounded-sm bg-primary border border-primary mt-1 relative overflow-hidden">
              <div className="w-full h-2 bg-vanilla/60" />
            </div>

            {/* Serving plate */}
            <div className="cake-plate w-56 h-3 rounded-full bg-vanilla border border-outline-variant mt-1.5" />

            <span className="absolute top-3 left-3 font-label text-label-sm text-on-surface-variant">
              Layered on scroll
            </span>
          </div>

          {/* Final Reveal: Actual Rasmalai Cake Photograph */}
          <div className="cake-real-card rounded-xl overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-cocoa-sm group">
            <div className="patisserie-frame p-4 flex items-center justify-center">
              <div className="w-44 h-44 rounded-lg overflow-hidden border-2 border-white shadow-cocoa-sm bg-vanilla">
                <img
                  src="/assets/cakes/rasmalai-cake-slice.jpg"
                  alt="Rasmalai Cake Slice from the supplied bakery PDF"
                  loading="lazy"
                  decoding="async"
                  className="photo-crop-square"
                />
              </div>
            </div>
            <div className="p-gutter-md border-t border-outline-variant/60">
              <p className="font-title text-title-md text-on-surface">Rasmalai Cake</p>
              <p className="text-body-sm text-on-surface-variant">Celebration favourite</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-tertiary uppercase tracking-wider">
            Layered for Every Occasion
          </span>
          <h2
            id="cake-craft-heading"
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance"
          >
            Celebration Cakes, Pastries &amp; Desserts
          </h2>
          <p className="text-body-lg text-on-surface-variant text-pretty">
            From rich chocolate cakes and butterscotch pastry cakes to chilled cheesecake slices,
            every celebration finds its centerpiece here.
          </p>
          <div>
            <Link
              to="/products"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-secondary transition-colors"
            >
              Browse All Products
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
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
