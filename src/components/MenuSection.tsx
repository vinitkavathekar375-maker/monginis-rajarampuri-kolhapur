import { Link } from 'react-router-dom';
import type { MenuItem } from '../data/menu';

interface MenuSectionProps {
  title: string;
  subtitle?: string;
  items: MenuItem[];
  variant?: 'text' | 'image';
}

function DietIndicator({ diet }: { diet?: MenuItem['diet'] }) {
  if (!diet) return null;

  if (diet === 'both') {
    return (
      <div className="flex items-center gap-gutter-sm mt-1">
        <span className="inline-flex items-center gap-1 text-label-sm font-label text-veg">
          <span className="w-2 h-2 rounded-full bg-veg" aria-hidden="true" />
          Veg
        </span>
        <span className="inline-flex items-center gap-1 text-label-sm font-label text-non-veg">
          <span className="w-2 h-2 rounded-full bg-non-veg" aria-hidden="true" />
          Chicken
        </span>
      </div>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 text-label-sm font-label mt-1 ${
        diet === 'veg' ? 'text-veg' : 'text-non-veg'
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${diet === 'veg' ? 'bg-veg' : 'bg-non-veg'}`}
        aria-hidden="true"
      />
      {diet === 'veg' ? 'Veg' : 'Non-Veg'}
    </span>
  );
}

export function MenuSection({ title, subtitle, items, variant = 'text' }: MenuSectionProps) {
  if (items.length === 0) return null;

  return (
    <section className="mb-section-sm">
      <div className="flex items-baseline justify-between border-b border-outline-variant pb-gutter-sm mb-gutter-lg gap-4">
        <h2 className="font-headline text-headline-md text-on-surface">{title}</h2>
        {subtitle && (
          <span className="font-label text-label-md text-on-surface-variant shrink-0">
            {subtitle}
          </span>
        )}
      </div>

      {variant === 'text' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {items.map((item) => (
            <article
              key={item.id}
              className="bg-surface-container-lowest rounded-md border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-cocoa-sm hover:shadow-cocoa-md transition-shadow"
            >
              <header className="flex items-start justify-between gap-gutter-md">
                <div className="min-w-0">
                  <h3 className="font-title text-title-md xl:text-title-lg text-on-surface leading-snug">
                    {item.name}
                  </h3>
                  <DietIndicator diet={item.diet} />
                </div>
                {item.priceLabel && (
                  <span className="font-title text-title-md text-on-surface tabular-nums shrink-0 whitespace-nowrap pt-0.5">
                    {item.priceLabel}
                  </span>
                )}
              </header>
              <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-2">
                <span className="text-body-sm text-on-surface-variant">
                  {item.note ?? 'Confirm availability in-store'}
                </span>
                <Link
                  to={`/contact?item=${encodeURIComponent(item.name)}`}
                  className="rounded-full bg-primary text-on-primary px-gutter-md py-1.5 font-label text-label-md hover:bg-on-primary-container transition-colors shrink-0"
                >
                  {item.actionLabel ?? 'Enquire'}
                </Link>
              </footer>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {items.map((item) => (
            <article
              key={item.id}
              className="group bg-surface-container-lowest rounded-md border border-outline-variant overflow-hidden flex flex-col shadow-cocoa-sm hover:shadow-cocoa-md transition-shadow"
            >
              <div className="patisserie-frame p-3 flex items-center justify-center">
                <div className="w-full aspect-square max-w-[200px] rounded-sm overflow-hidden bg-vanilla border border-outline-variant/60">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.imageAlt ?? item.name}
                      loading="lazy"
                      decoding="async"
                      className={item.needsThumbnailCrop ? 'photo-crop-square' : 'photo-crop-clean'}
                    />
                  )}
                </div>
              </div>
              <div className="p-gutter-md flex flex-col gap-gutter-sm flex-1 justify-between border-t border-outline-variant/60">
                <div className="flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-title text-title-md text-on-surface leading-snug">
                      {item.name}
                    </h3>
                    {item.diet && item.diet !== 'both' && (
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 mt-1.5 ${
                          item.diet === 'veg' ? 'bg-veg' : 'bg-non-veg'
                        }`}
                        title={item.diet === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
                        aria-label={item.diet === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
                      />
                    )}
                  </div>
                  <span className="text-body-sm text-on-surface-variant">
                    {item.priceLabel ?? 'Price on enquiry'}
                  </span>
                </div>
                <Link
                  to={`/contact?item=${encodeURIComponent(item.name)}`}
                  className="self-start rounded-full bg-primary text-on-primary px-gutter-md py-1.5 font-label text-label-md hover:bg-on-primary-container transition-colors"
                >
                  {item.actionLabel ?? 'Enquire'}
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
