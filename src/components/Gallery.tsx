import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { GalleryPhoto } from '../data/products';

interface GalleryProps {
  photos: GalleryPhoto[];
}

export function GalleryGrid({ photos }: GalleryProps) {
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
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-gutter-lg space-y-gutter-lg">
        {photos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="block w-full text-left rounded-md overflow-hidden border border-outline-variant bg-surface-container-lowest group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary break-inside-avoid shadow-cocoa-sm hover:shadow-cocoa-md transition-shadow"
          >
            <div className="patisserie-frame p-3">
              <div
                className={`overflow-hidden rounded-sm bg-vanilla border border-outline-variant/60 ${
                  photo.aspect === 'wide'
                    ? 'aspect-[16/9]'
                    : photo.aspect === 'landscape'
                    ? 'aspect-[4/3]'
                    : 'aspect-square'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className={photo.needsThumbnailCrop ? 'photo-crop-square' : 'photo-crop-clean'}
                />
              </div>
            </div>
            <div className="p-gutter-md border-t border-outline-variant/60 flex items-center justify-between gap-2">
              <span className="font-label text-label-md text-on-surface">{photo.caption}</span>
              <span className="text-label-sm font-label text-secondary shrink-0">View</span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-on-primary-container/90 backdrop-blur-sm flex items-center justify-center p-gutter-md"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant shadow-cocoa-lg"
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-surface-container-lowest/95 text-on-surface border border-outline-variant flex items-center justify-center z-20 hover:bg-vanilla transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="relative patisserie-frame p-6 sm:p-8 flex items-center justify-center min-h-[260px] sm:min-h-[340px]">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous photograph"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface-container-lowest/95 text-on-surface border border-outline-variant flex items-center justify-center hover:bg-vanilla transition-colors z-10"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>

                <div className="max-w-md w-full rounded-md overflow-hidden border-2 border-white shadow-cocoa-md bg-vanilla">
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    className={`w-full max-h-[60vh] object-contain mx-auto ${
                      activePhoto.needsThumbnailCrop ? 'scale-[1.12] origin-[50%_35%]' : ''
                    }`}
                  />
                </div>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next photograph"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface-container-lowest/95 text-on-surface border border-outline-variant flex items-center justify-center hover:bg-vanilla transition-colors z-10"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-gutter-md border-t border-outline-variant flex items-center justify-between gap-4">
                <p className="font-title text-title-md text-on-surface">{activePhoto.caption}</p>
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums shrink-0">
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
