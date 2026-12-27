import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { GalleryPhoto } from '../data/products';

export function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
  }, [photos.length]);
  const next = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, close, prev, next]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
        {photos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group text-left rounded-md bg-surface-container-lowest border border-outline-variant p-gutter-sm shadow-botanical-sm hover:border-sage-dark transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sage-dark"
          >
            <div className="overflow-hidden rounded-sm h-56 bg-surface-container-low">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="editorial-photo"
              />
            </div>
            <div className="pt-gutter-sm px-gutter-xs flex items-center justify-between gap-2">
              <span className="font-title text-title-md text-sage-dark">{photo.caption}</span>
              <ZoomIn className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-on-surface/80 backdrop-blur-sm flex items-center justify-center p-gutter-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface-container-lowest rounded-xl max-w-3xl w-full p-gutter-md shadow-botanical-lg flex flex-col gap-gutter-md border border-outline-variant"
            >
              <div className="flex items-center justify-between gap-gutter-md">
                <h2 id="lightbox-title" className="font-display text-headline-sm text-sage-dark">
                  {activePhoto.caption}
                </h2>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close preview"
                  className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-sage-dark hover:bg-surface-container-low"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative rounded-md overflow-hidden bg-surface-container-low flex items-center justify-center">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous photograph"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface-container-lowest/95 border border-outline-variant flex items-center justify-center text-sage-dark hover:bg-surface-container-low z-10"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>

                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="w-full max-h-[65vh] object-contain"
                />

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next photograph"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface-container-lowest/95 border border-outline-variant flex items-center justify-center text-sage-dark hover:bg-surface-container-low z-10"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center justify-between text-label-sm font-label text-on-surface-variant">
                <span>
                  {activePhoto.isRealStorePhoto
                    ? 'Original bakery photograph'
                    : 'Editorial food presentation'}
                </span>
                <span className="tabular-nums">
                  {activeIndex + 1} / {photos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
