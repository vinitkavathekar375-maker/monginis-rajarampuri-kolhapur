import { useMemo, useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategoryId } from '../data/menu';
import { MenuSection } from '../components/MenuSection';

export function MenuPage() {
  const [activeFilter, setActiveFilter] = useState<MenuCategoryId>('all');

  const grouped = useMemo(() => {
    return {
      soups: MENU_ITEMS.filter((i) => i.category === 'soups'),
      salads: MENU_ITEMS.filter((i) => i.category === 'salads'),
      pastas: MENU_ITEMS.filter((i) => i.category === 'pastas'),
      pizzas: MENU_ITEMS.filter((i) => i.category === 'pizzas'),
      sandwiches: MENU_ITEMS.filter((i) => i.category === 'sandwiches'),
      cakes: MENU_ITEMS.filter((i) => i.category === 'cakes'),
    };
  }, []);

  const show = (cat: Exclude<MenuCategoryId, 'all'>) =>
    activeFilter === 'all' || activeFilter === cat;

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveFilter(MENU_CATEGORIES[(idx + 1) % MENU_CATEGORIES.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveFilter(
        MENU_CATEGORIES[(idx - 1 + MENU_CATEGORIES.length) % MENU_CATEGORIES.length].id
      );
    }
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-page-margin py-gutter-lg pb-section-sm flex flex-col gap-gutter-xl">
      {/* Sage Menu Banner */}
      <section className="rounded-xl bg-sage text-white p-gutter-lg sm:p-gutter-xl shadow-botanical-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-white/85 uppercase tracking-wider">
            Rajarampuri Café &amp; Bakery
          </span>
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-white">
            Our Menu
          </h1>
          <p className="font-body text-body-md text-white/90 max-w-prose">
            Soups, salads, and pastas with reference pricing, alongside freshly baked pizzas,
            sandwiches, snacks, and signature celebration cakes.
          </p>
        </div>
        <div className="flex items-center gap-gutter-sm shrink-0">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-gutter-md py-1.5 font-label text-label-md text-white">
            <span className="w-2.5 h-2.5 rounded-full bg-veg border border-white" aria-hidden="true" />
            Veg
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-gutter-md py-1.5 font-label text-label-md text-white">
            <span className="w-2.5 h-2.5 rounded-full bg-non-veg border border-white" aria-hidden="true" />
            Non-Veg
          </span>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Menu categories"
        className="flex flex-wrap items-center gap-gutter-sm"
      >
        {MENU_CATEGORIES.map((cat, idx) => {
          const isActive = activeFilter === cat.id;
          return (
            <button
              key={cat.id}
              id={`menu-tab-${cat.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="menu-tabpanel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveFilter(cat.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`rounded-full px-gutter-lg py-2 font-label text-label-lg transition-colors ${
                isActive
                  ? 'bg-sage-dark text-white shadow-botanical-sm'
                  : 'bg-surface-container-low text-on-surface border border-outline-variant hover:border-sage-dark'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div
        id="menu-tabpanel"
        role="tabpanel"
        aria-labelledby={`menu-tab-${activeFilter}`}
        className="flex flex-col gap-section-sm"
      >
        {show('soups') && <MenuSection title="Soups" items={grouped.soups} variant="text" />}
        {show('salads') && <MenuSection title="Salads" items={grouped.salads} variant="text" />}
        {show('pastas') && <MenuSection title="Pastas" items={grouped.pastas} variant="text" />}
        {show('pizzas') && <MenuSection title="Pizzas" items={grouped.pizzas} variant="image" />}
        {show('sandwiches') && (
          <MenuSection
            title="Sandwiches & Snacks"
            items={grouped.sandwiches}
            variant="image"
          />
        )}
        {show('cakes') && (
          <MenuSection
            title="Cakes & Pastries"
            items={grouped.cakes}
            variant="compact-horizontal"
          />
        )}
      </div>

      <p className="text-body-sm text-on-surface-variant text-center">
        Reference pricing shown for Soups, Salads &amp; Pastas — please confirm current menu
        prices and daily availability at the counter.
      </p>
    </div>
  );
}
