import { Link } from 'react-router-dom';
import type { MenuItem } from '../data/menu';
import { SectionRuleTitle } from './BotanicalFiligree';

interface MenuSectionProps {
  title: string;
  items: MenuItem[];
  variant?: 'text' | 'image' | 'compact-horizontal';
}

function DietSquare({ diet }: { diet?: MenuItem['diet'] }) {
  if (!diet) return null;

  if (diet === 'both') {
    return (
      <div className="flex items-center gap-1.5 shrink-0">
        <span
          aria-label="Vegetarian option"
          title="Vegetarian"
          className="w-5 h-5 rounded-sm border border-veg flex items-center justify-center"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-veg" aria-hidden="true" />
        </span>
        <span
          aria-label="Chicken option"
          title="Chicken"
          className="w-5 h-5 rounded-sm border border-non-veg flex items-center justify-center"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-non-veg" aria-hidden="true" />
        </span>
      </div>
    );
  }

  const isVeg = diet === 'veg';
  return (
    <span
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`w-5 h-5 rounded-sm border flex items-center justify-center shrink-0 ${
        isVeg ? 'border-veg' : 'border-non-veg'
      }`}
    >
      <span
        className={`w-2.5 h-2.5 rounded-full ${isVeg ? 'bg-veg' : 'bg-non-veg'}`}
        aria-hidden="true"
      />
    </span>
  );
}

export function MenuSection({ title, items, variant = 'text' }: MenuSectionProps) {
  if (items.length === 0) return null;

  return (
    <section className="flex flex-col gap-gutter-md">
      <SectionRuleTitle title={title} />

      {variant === 'text' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {items.map((item) => (
            <article
              key={item.id}
              className="rounded-md bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm shadow-botanical-sm hover:border-sage-dark transition-colors"
            >
              <div className="flex items-start justify-between gap-gutter-sm">
                <div className="min-w-0">
                  <h3 className="font-title text-title-md text-sage-dark leading-snug">
                    {item.name}
                  </h3>
                  {item.note && (
                    <span className="text-body-sm text-on-surface-variant">{item.note}</span>
                  )}
                </div>
                <DietSquare diet={item.diet} />
              </div>

              <div className="flex items-center justify-between gap-2 pt-gutter-xs border-t border-outline-variant/50">
                <p className="font-label text-label-lg text-terracotta tabular-nums">
                  {item.priceLabel ?? 'Price on enquiry'}
                </p>
                <Link
                  to={`/contact?item=${encodeURIComponent(item.name)}`}
                  className="font-label text-label-sm text-sage-dark hover:text-terracotta underline transition-colors"
                >
                  Enquire
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {variant === 'image' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {items.map((item) => (
            <article
              key={item.id}
              className="group rounded-md bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm shadow-botanical-sm hover:border-sage-dark transition-colors"
            >
              <div className="w-full h-40 rounded-sm overflow-hidden bg-surface-container-low">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.imageAlt ?? item.name}
                    loading="lazy"
                    decoding="async"
                    className="editorial-photo"
                  />
                )}
              </div>
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-title text-title-md text-sage-dark leading-snug">
                  {item.name}
                </h3>
                <DietSquare diet={item.diet} />
              </div>
              <div className="flex items-center justify-between gap-2 mt-auto">
                <span className="font-label text-label-sm text-terracotta">
                  {item.note ?? 'Confirm price in-store'}
                </span>
                <Link
                  to={`/contact?item=${encodeURIComponent(item.name)}`}
                  className="font-label text-label-sm text-sage-dark hover:text-terracotta underline"
                >
                  Enquire
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {variant === 'compact-horizontal' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {items.map((item) => (
            <article
              key={item.id}
              className="group rounded-md bg-surface-container-lowest border border-outline-variant p-gutter-md flex items-center gap-gutter-md shadow-botanical-sm hover:border-sage-dark transition-colors"
            >
              <div className="w-24 h-24 rounded-sm overflow-hidden shrink-0 bg-surface-container-low">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.imageAlt ?? item.name}
                    loading="lazy"
                    decoding="async"
                    className="editorial-photo"
                  />
                )}
              </div>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <h3 className="font-title text-title-md text-sage-dark leading-snug">
                  {item.name}
                </h3>
                <span className="font-label text-label-sm text-terracotta">
                  {item.note ?? 'Price on enquiry'}
                </span>
                <Link
                  to={`/contact?item=${encodeURIComponent(item.name)}`}
                  className="font-label text-label-sm text-sage-dark hover:text-terracotta underline self-start mt-0.5"
                >
                  Order / Enquire
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
