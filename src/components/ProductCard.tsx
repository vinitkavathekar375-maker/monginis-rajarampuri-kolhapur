import { motion } from 'framer-motion';
import type { ProductItem } from '../data/products';

interface ProductCardProps {
  product: ProductItem;
  onSelect?: (product: ProductItem) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 1, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-md bg-surface-container-lowest border border-outline-variant shadow-botanical-sm hover:border-sage-dark transition-colors overflow-hidden"
    >
      <button
        type="button"
        onClick={() => onSelect?.(product)}
        aria-label={`View details for ${product.name}`}
        className="w-full p-gutter-md flex items-center gap-gutter-md text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-sage-dark"
      >
        <div className="w-28 h-28 rounded-sm overflow-hidden shrink-0 border border-outline-variant/60 bg-surface-container-low">
          <img
            src={product.image}
            alt={product.alt}
            loading="lazy"
            decoding="async"
            className="editorial-photo"
          />
        </div>
        <div className="flex flex-col gap-gutter-xs pr-gutter-lg min-w-0">
          <span className="font-label text-label-sm text-on-surface-variant">
            {product.subtitle}
          </span>
          <h2 className="font-title text-title-md text-sage-dark leading-snug">
            {product.name}
          </h2>
          <span className="font-label text-label-sm text-terracotta">{product.priceNote}</span>
        </div>
      </button>

      {product.diet && (
        <span
          aria-label={product.diet === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
          title={product.diet === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
          className={`pointer-events-none absolute bottom-3 right-3 w-7 h-7 rounded-sm text-white flex items-center justify-center ${
            product.diet === 'veg' ? 'bg-sage-dark' : 'bg-non-veg'
          }`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-white" aria-hidden="true" />
        </span>
      )}
    </motion.article>
  );
}
