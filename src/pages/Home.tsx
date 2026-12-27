import { FormEvent, useState } from 'react';
import {
  CakeSlice,
  CheckCircle2,
  Clock,
  Coffee,
  Croissant,
  Heart,
  Leaf,
  MapPin,
  Pizza,
  Star,
  Store,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS } from '../data/business';
import { Hero } from '../components/Hero';
import {
  FiligreeCornerSmall,
  SectionRuleTitle,
} from '../components/BotanicalFiligree';
import {
  CakeCraftSection,
  PizzaCraftSection,
  RevealGroup,
} from '../components/ScrollAnimations';
import { LinkButton } from '../components/Button';

export function HomePage() {
  const [quickInput, setQuickInput] = useState('');
  const [quickSent, setQuickSent] = useState(false);

  const handleQuickSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!quickInput.trim()) return;
    setQuickSent(true);
    setQuickInput('');
  };

  return (
    <div>
      {/* Hero with embedded overlay Navbar & diagonal sage backdrop */}
      <Hero />

      <div className="max-w-7xl w-full mx-auto px-page-margin py-section-sm flex flex-col gap-section-sm">
        {/* Section 2: 4-Card Highlight Row */}
        <section id="highlights" aria-label="Bakery highlights">
          <RevealGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <article className="reveal-item rounded-md bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm shadow-botanical-sm">
              <span className="w-8 h-8 rounded-full border border-sage-dark/40 flex items-center justify-center text-sage-dark">
                <CakeSlice className="w-4 h-4" aria-hidden="true" />
              </span>
              <h2 className="font-headline text-headline-sm text-sage-dark">Celebration Cakes</h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Chocolate, Rasmalai &amp; Butterscotch cakes ready for birthdays and milestones.
              </p>
            </article>

            <article className="reveal-item rounded-md bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm shadow-botanical-sm">
              <span className="w-8 h-8 rounded-full border border-sage-dark/40 flex items-center justify-center text-sage-dark">
                <Pizza className="w-4 h-4" aria-hidden="true" />
              </span>
              <h2 className="font-headline text-headline-sm text-sage-dark">Hot Café Pizzas</h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Freshly baked Indian Tikka, Margherita, Pesto &amp; Veg Cheese pizzas served warm.
              </p>
            </article>

            <article className="reveal-item rounded-md bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm shadow-botanical-sm">
              <span className="w-8 h-8 rounded-full border border-sage-dark/40 flex items-center justify-center text-sage-dark">
                <Croissant className="w-4 h-4" aria-hidden="true" />
              </span>
              <h2 className="font-headline text-headline-sm text-sage-dark">Bakery Snacks</h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Flaky Paneer Puffs, Bombay Chutney Sandwiches &amp; Roll Manchurian platters.
              </p>
            </article>

            <article className="reveal-item rounded-md bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm shadow-botanical-sm">
              <span className="w-8 h-8 rounded-full border border-sage-dark/40 flex items-center justify-center text-sage-dark">
                <Store className="w-4 h-4" aria-hidden="true" />
              </span>
              <h2 className="font-headline text-headline-sm text-sage-dark">Takeaway &amp; Delivery</h2>
              <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                Opens 10 AM Sun · {BUSINESS.priceRange} · Rajarampuri 1st Lane, Kolhapur.
              </p>
            </article>
          </RevealGroup>
        </section>

        {/* Section 3: Sage Green 3-Plate Showcase Band */}
        <section
          id="signatures"
          className="rounded-xl bg-sage text-on-primary p-gutter-lg sm:p-gutter-xl shadow-botanical-md"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-4 flex flex-col items-start gap-gutter-md">
              <h2 className="font-display text-headline-lg text-white text-balance">
                Signature Cakes &amp; Café Plates
              </h2>
              <p className="font-body text-body-md text-white/90 text-pretty">
                Crafted fresh for Rajarampuri’s celebrations—from saffron-kissed Rasmalai slices to
                classic chocolate truffle and crisp café pizzas.
              </p>
              <LinkButton to="/products" variant="outline-light" size="lg">
                View All Products
              </LinkButton>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/25">
              <Link
                to="/products?category=cakes"
                className="group flex flex-col items-center text-center gap-gutter-sm px-gutter-md py-gutter-sm"
              >
                <div className="w-40 h-40 rounded-full bg-surface-container-lowest p-1.5 shadow-botanical-lg border-4 border-sage-light/60 overflow-hidden">
                  <img
                    src="/assets/food/rasmalai-cake-slice.jpg"
                    alt="Rasmalai Cake Slice garnished with pistachio"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-full editorial-photo"
                  />
                </div>
                <h3 className="font-headline text-headline-sm text-white pt-gutter-xs">
                  Rasmalai Cake
                </h3>
                <span className="font-label text-label-md text-white/85">Saffron &amp; Pistachio</span>
              </Link>

              <Link
                to="/products?category=cakes"
                className="group flex flex-col items-center text-center gap-gutter-sm px-gutter-md py-gutter-sm"
              >
                <div className="w-40 h-40 rounded-full bg-surface-container-lowest p-1.5 shadow-botanical-lg border-4 border-sage-light/60 overflow-hidden">
                  <img
                    src="/assets/food/chocolate-cake.jpg"
                    alt="Chocolate Truffle Celebration Cake"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-full editorial-photo"
                  />
                </div>
                <h3 className="font-headline text-headline-sm text-white pt-gutter-xs">
                  Chocolate Truffle
                </h3>
                <span className="font-label text-label-md text-white/85">Celebration Classic</span>
              </Link>

              <Link
                to="/products?category=pizzas"
                className="group flex flex-col items-center text-center gap-gutter-sm px-gutter-md py-gutter-sm"
              >
                <div className="w-40 h-40 rounded-full bg-surface-container-lowest p-1.5 shadow-botanical-lg border-4 border-sage-light/60 overflow-hidden">
                  <img
                    src="/assets/food/margherita-pizza.jpg"
                    alt="Freshly baked Margherita Pizza"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-full editorial-photo"
                  />
                </div>
                <h3 className="font-headline text-headline-sm text-white pt-gutter-xs">
                  Margherita Pizza
                </h3>
                <span className="font-label text-label-md text-white/85">Freshly Baked</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Section 4: 3-Card Product Row with Top Hairline Dividers */}
        <section id="menu-picks" className="flex flex-col gap-gutter-lg">
          <SectionRuleTitle title="Fresh from the Oven" />

          <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            <article className="reveal-item group relative rounded-md bg-surface-container-lowest border border-outline-variant p-gutter-md flex items-center gap-gutter-md shadow-botanical-sm hover:border-sage-dark transition-colors">
              <div className="w-28 h-28 rounded-sm overflow-hidden shrink-0 border border-outline-variant/60">
                <img
                  src="/assets/food/indian-tikka-pizza.jpg"
                  alt="Indian Tikka Pizza"
                  loading="lazy"
                  decoding="async"
                  className="editorial-photo"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs pr-gutter-lg">
                <h3 className="font-title text-title-md text-sage-dark">Indian Tikka Pizza</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Spiced paneer &amp; crisp veggies on a golden crust.
                </p>
                <span className="font-label text-label-sm text-terracotta">
                  Confirm price in-store
                </span>
              </div>
              <span
                aria-label="Vegetarian"
                title="Vegetarian"
                className="absolute bottom-3 right-3 w-7 h-7 rounded-sm bg-sage-dark text-white flex items-center justify-center"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-white" aria-hidden="true" />
              </span>
            </article>

            <article className="reveal-item group relative rounded-md bg-surface-container-lowest border border-outline-variant p-gutter-md flex items-center gap-gutter-md shadow-botanical-sm hover:border-sage-dark transition-colors">
              <div className="w-28 h-28 rounded-sm overflow-hidden shrink-0 border border-outline-variant/60">
                <img
                  src="/assets/food/bombay-chutney-sandwich.jpg"
                  alt="Bombay Chutney Sandwich"
                  loading="lazy"
                  decoding="async"
                  className="editorial-photo"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs pr-gutter-lg">
                <h3 className="font-title text-title-md text-sage-dark">
                  Bombay Chutney Sandwich
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Layered mint chutney &amp; fresh vegetable grill.
                </p>
                <span className="font-label text-label-sm text-terracotta">
                  Confirm price in-store
                </span>
              </div>
              <span
                aria-label="Vegetarian"
                title="Vegetarian"
                className="absolute bottom-3 right-3 w-7 h-7 rounded-sm bg-sage-dark text-white flex items-center justify-center"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-white" aria-hidden="true" />
              </span>
            </article>

            <article className="reveal-item group relative rounded-md bg-surface-container-lowest border border-outline-variant p-gutter-md flex items-center gap-gutter-md shadow-botanical-sm hover:border-sage-dark transition-colors">
              <div className="w-28 h-28 rounded-sm overflow-hidden shrink-0 border border-outline-variant/60">
                <img
                  src="/assets/food/paneer-puff.jpg"
                  alt="Golden flaky Paneer Puff"
                  loading="lazy"
                  decoding="async"
                  className="editorial-photo"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs pr-gutter-lg">
                <h3 className="font-title text-title-md text-sage-dark">Flaky Paneer Puff</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Crisp golden pastry filled with spiced paneer.
                </p>
                <span className="font-label text-label-sm text-terracotta">
                  Confirm price in-store
                </span>
              </div>
              <span
                aria-label="Vegetarian"
                title="Vegetarian"
                className="absolute bottom-3 right-3 w-7 h-7 rounded-sm bg-sage-dark text-white flex items-center justify-center"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-white" aria-hidden="true" />
              </span>
            </article>
          </RevealGroup>
        </section>

        {/* Scroll-Driven Pizza & Cake Craft Animations */}
        <PizzaCraftSection />
        <CakeCraftSection />

        {/* Section 5: Sage Green Split Feature Band (Real Shop Storefront / Seating Photo!) */}
        <section
          id="ambience"
          className="rounded-xl bg-sage text-on-primary p-gutter-lg sm:p-gutter-xl shadow-botanical-md"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md">
              <h2 className="font-display text-headline-lg text-white text-balance">
                Visit Our Rajarampuri Store &amp; Celebration Counter
              </h2>
              <p className="font-body text-body-md text-white/90 max-w-prose text-pretty">
                Stop by our shop near Janta Bazaar for freshly stocked celebration cakes, takeaway
                boxes, and custom-weighted orders for Kolhapur’s special occasions.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-xs">
                <LinkButton to="/contact" variant="primary" size="lg">
                  Book a Cake
                </LinkButton>
                <div className="flex items-center gap-gutter-md text-white/90">
                  <span
                    className="w-9 h-9 rounded-full border border-white/40 flex items-center justify-center"
                    title="Freshly Baked"
                  >
                    <Leaf className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span
                    className="w-9 h-9 rounded-full border border-white/40 flex items-center justify-center"
                    title="Loved by Kolhapur"
                  >
                    <Heart className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span
                    className="w-9 h-9 rounded-full border border-white/40 flex items-center justify-center"
                    title="Coffee & Snacks"
                  >
                    <Coffee className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border-2 border-white/30 shadow-botanical-lg bg-surface-container-lowest">
                <img
                  src="/assets/bakery/storefront.jpg"
                  alt="Monginis Cake Shop Rajarampuri storefront signboard"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-64 lg:h-72 object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Botanical Contact & Quick Enquiry Card */}
        <section
          id="contact-enquiry"
          className="relative rounded-xl bg-surface-container border border-outline-variant p-gutter-lg sm:p-gutter-xl shadow-botanical-sm overflow-hidden"
        >
          <FiligreeCornerSmall
            side="left"
            className="hidden md:block absolute bottom-0 left-0 w-28 h-28"
          />
          <FiligreeCornerSmall
            side="right"
            className="hidden md:block absolute bottom-0 right-0 w-28 h-28"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md lg:border-r lg:border-outline-variant lg:pr-gutter-xl">
              <div className="flex items-start gap-gutter-md">
                <span className="w-9 h-9 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-sage-dark shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-sage-dark">Visit Our Store</span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {BUSINESS.address}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span className="w-9 h-9 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-sage-dark shrink-0">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-sage-dark">Opening Hours</span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Opens 10 AM Sun · Takeaway &amp; Delivery
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span className="w-9 h-9 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-sage-dark shrink-0">
                  <Star className="w-4 h-4 fill-terracotta text-terracotta" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-sage-dark tabular-nums">
                    {BUSINESS.rating.value} ★ ({BUSINESS.rating.reviewCount} Google Reviews)
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {BUSINESS.priceRange} · {BUSINESS.category}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-gutter-md lg:pl-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-display text-headline-md text-sage-dark">
                  Quick Cake &amp; Takeaway Enquiry
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Share your phone number or email with your occasion, and prepare your enquiry for
                  our Rajarampuri counter.
                </p>
              </div>

              <form
                onSubmit={handleQuickSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm bg-surface-container-lowest border border-outline-variant rounded-2xl sm:rounded-full p-1.5 shadow-botanical-sm"
              >
                <label htmlFor="quick-enquiry-contact" className="sr-only">
                  Phone number or email for follow-up
                </label>
                <input
                  id="quick-enquiry-contact"
                  type="text"
                  required
                  value={quickInput}
                  onChange={(e) => {
                    setQuickInput(e.target.value);
                    if (quickSent) setQuickSent(false);
                  }}
                  placeholder="Phone or email · e.g. Rasmalai Cake 1kg"
                  className="flex-1 border-0 bg-transparent px-gutter-md py-2 text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-terracotta hover:bg-terracotta-dark text-on-terracotta font-label text-label-lg px-gutter-xl py-2.5 transition-colors shrink-0"
                >
                  Send Enquiry
                </button>
              </form>

              {quickSent && (
                <p role="status" className="font-body text-body-sm text-veg flex items-center gap-gutter-xs">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Thank you! Your enquiry note is ready—visit us at Rajarampuri 1st Lane for
                    immediate confirmation.
                  </span>
                </p>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
