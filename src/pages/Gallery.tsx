import { useMemo, useState } from 'react';
import { GALLERY_PHOTOS } from '../data/products';
import { GalleryGrid } from '../components/Gallery';
import { SectionHeading } from '../components/SectionHeading';

type GalleryFilter = 'all' | 'bakery' | 'cakes' | 'savory';

const FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: `All (${GALLERY_PHOTOS.length})` },
  { id: 'bakery', label: 'Shop & Ambience' },
  { id: 'cakes', label: 'Cakes & Pastries' },
  { id: 'savory', label: 'Pizzas & Snacks' },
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
    <div className="min-h-screen py-section-sm lg:py-section-lg bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
        <div className="mb-gutter-xl">
          <SectionHeading
            as="h1"
            size="display-md"
            eyebrow="Inside & Outside Our Shop"
            title="Visual Gallery"
            description="Click any photograph to view it in the lightbox with previous/next controls and keyboard navigation (Left, Right, Escape)."
          />
        </div>

        <div
          className="flex flex-wrap gap-gutter-sm mb-gutter-xl"
          role="tablist"
          aria-label="Gallery categories"
        >
          {FILTERS.map((f, idx) => {
            const isActive = filter === f.id;
            return (
              <button
                key={f.id}
                id={`gallery-tab-${f.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="gallery-tabpanel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setFilter(f.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`rounded-full px-gutter-lg py-2 font-label text-label-lg transition-all duration-state-change ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-cocoa-sm'
                    : 'bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-vanilla'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div
          id="gallery-tabpanel"
          role="tabpanel"
          aria-labelledby={`gallery-tab-${filter}`}
        >
          <GalleryGrid photos={photos} />
        </div>
      </div>
    </div>
  );
}
