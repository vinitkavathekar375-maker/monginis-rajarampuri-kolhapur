import { motion } from 'framer-motion';
import type { ProductItem } from '../data/products';

interface ProductCardProps {
  product: ProductItem;
  onSelect?: (product: ProductItem) => void;
}

const badgeToneClasses: Record<ProductItem['badgeTone'], string> = {
  tertiary: 'bg-tertiary-container text-on-tertiary-container',
  secondary: 'bg-secondary-container text-on-secondary-container',
  neutral: 'bg-vanilla text-on-surface',
};

export function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 1, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-surface-container-lowest rounded-md border border-outline-variant overflow-hidden shadow-cocoa-sm hover:shadow-cocoa-md transition-shadow duration-card-hover flex flex-col h-full"
    >
      <button
        type="button"
        onClick={() => onSelect?.(product)}
        className="text-left flex flex-col h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        aria-label={`View details for ${product.name}`}
      >
        <div className="aspect-square overflow-hidden patisserie-frame p-3 flex items-center justify-center relative">
          <div className="w-full h-full rounded-sm overflow-hidden bg-vanilla border border-outline-variant/60">
            <img
              src={product.image}
              alt={product.alt}
              loading="lazy"
              decoding="async"
              className={product.needsThumbnailCrop ? 'photo-crop-square' : 'photo-crop-clean'}
            />
          </div>
          {product.diet && (
            <span
              className={`absolute top-5 right-5 inline-flex items-center gap-1 rounded-full bg-surface-container-lowest/95 px-2 py-0.5 border border-outline-variant/70 text-label-sm font-label ${
                product.diet === 'veg' ? 'text-veg' : 'text-non-veg'
              }`}
              aria-label={product.diet === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  product.diet === 'veg' ? 'bg-veg' : 'bg-non-veg'
                }`}
                aria-hidden="true"
              />
              {product.diet === 'veg' ? 'Veg' : 'Non-Veg'}
            </span>
          )}
        </div>
        <div className="p-gutter-md flex flex-col gap-1.5 mt-auto border-t border-outline-variant/60">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-title text-title-md text-on-surface leading-snug">
              {product.name}
            </h3>
            <span
              className={`rounded-full px-2.5 py-0.5 font-label text-label-sm shrink-0 ${
                badgeToneClasses[product.badgeTone]
              }`}
            >
              {product.badge}
            </span>
          </div>
          <span className="text-body-sm text-on-surface-variant">
            Price on enquiry · Confirm in-store
          </span>
        </div>
      </button>
    </motion.article>
  );
}
