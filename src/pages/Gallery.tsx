import { useMemo, useState } from 'react';
import { GALLERY_PHOTOS } from '../data/products';
import { GalleryGrid } from '../components/Gallery';

type GalleryFilter = 'all' | 'shop' | 'cakes' | 'snacks';

const FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: `All (${GALLERY_PHOTOS.length})` },
  { id: 'shop', label: 'Shop & Ambience' },
  { id: 'cakes', label: 'Cakes & Pastries' },
  { id: 'snacks', label: 'Pizzas & Snacks' },
];

export function GalleryPage() {
  const [filter, setFilter] = useState<GalleryFilter>('all');

  const photos = useMemo(() => {
    if (filter === 'all') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === filter);
  }, [filter]);

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setFilter(FILTERS[(idx + 1) % FILTERS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setFilter(FILTERS[(idx - 1 + FILTERS.length) % FILTERS.length].id);
    }
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-page-margin py-gutter-lg pb-section-sm flex flex-col gap-gutter-xl">
      <section className="rounded-xl bg-sage text-white p-gutter-lg sm:p-gutter-xl shadow-botanical-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-white/85 uppercase tracking-wider">
            Inside Monginis Rajarampuri
          </span>
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-white">
            Visual Gallery
          </h1>
          <p className="font-body text-body-md text-white/90 max-w-prose">
            A closer look at our real Kolhapur storefront and seating ambience alongside our
            celebration cakes, pastries, and freshly baked café plates.
          </p>
        </div>
      </section>

      <div
        role="tablist"
        aria-label="Gallery categories"
        className="flex flex-wrap items-center gap-gutter-sm"
      >
        {FILTERS.map((f, idx) => {
          const isActive = filter === f.id;
          return (
            <button
              key={f.id}
              id={`gtab-${f.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="gallery-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setFilter(f.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`rounded-full px-gutter-lg py-2 font-label text-label-lg transition-colors tabular-nums ${
                isActive
                  ? 'bg-sage-dark text-white shadow-botanical-sm'
                  : 'bg-surface-container-low text-on-surface border border-outline-variant hover:border-sage-dark'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div id="gallery-panel" role="tabpanel" aria-labelledby={`gtab-${filter}`}>
        <GalleryGrid photos={photos} />
      </div>
    </div>
  );
}
