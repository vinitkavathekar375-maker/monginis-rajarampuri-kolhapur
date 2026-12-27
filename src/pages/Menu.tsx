import { useMemo, useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategoryId } from '../data/menu';
import { MenuSection } from '../components/MenuSection';
import { SectionHeading } from '../components/SectionHeading';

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
    <div className="min-h-screen py-section-sm lg:py-section-lg bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
        <div className="mb-gutter-xl">
          <SectionHeading
            as="h1"
            size="display-md"
            eyebrow="Café & Bakery Menu"
            title="Our Menu"
            description="Browse soups, salads, and pastas alongside our pizzas, sandwiches, cakes, pastries, and desserts."
          />
          <p className="mt-gutter-sm text-body-sm text-on-surface-variant">
            Prices shown for Soups, Salads, and Pastas are reference prices — please confirm
            current pricing and daily availability at the counter.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex flex-wrap gap-gutter-sm mb-gutter-xl"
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
                className={`rounded-full px-gutter-lg py-2 font-label text-label-lg transition-all duration-state-change ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-cocoa-sm'
                    : 'bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-vanilla'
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
        >
          {show('soups') && (
            <MenuSection title="Soups" subtitle="Veg / Chicken" items={grouped.soups} variant="text" />
          )}
          {show('salads') && (
            <MenuSection title="Salads" items={grouped.salads} variant="text" />
          )}
          {show('pastas') && (
            <MenuSection title="Pastas" subtitle="Veg / Chicken" items={grouped.pastas} variant="text" />
          )}
          {show('pizzas') && (
            <MenuSection title="Pizzas" subtitle="Price on enquiry" items={grouped.pizzas} variant="image" />
          )}
          {show('sandwiches') && (
            <MenuSection
              title="Sandwiches & Snacks"
              subtitle="Price on enquiry"
              items={grouped.sandwiches}
              variant="image"
            />
          )}
          {show('cakes') && (
            <MenuSection
              title="Cakes, Pastries & Desserts"
              subtitle="Price on enquiry"
              items={grouped.cakes}
              variant="image"
            />
          )}
        </div>
      </div>
    </div>
  );
}
