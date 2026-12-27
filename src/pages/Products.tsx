import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type ProductCategoryId,
  type ProductItem,
} from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { SectionHeading } from '../components/SectionHeading';
import { LinkButton } from '../components/Button';

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('category') as ProductCategoryId | null;
  const validInitial: ProductCategoryId = PRODUCT_CATEGORIES.some((c) => c.id === initialParam)
    ? (initialParam as ProductCategoryId)
    : 'all';

  const [activeCat, setActiveCat] = useState<ProductCategoryId>(validInitial);
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  useEffect(() => {
    const param = searchParams.get('category') as ProductCategoryId | null;
    if (param && PRODUCT_CATEGORIES.some((c) => c.id === param)) {
      setActiveCat(param);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProduct]);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat = activeCat === 'all' || p.category === activeCat;
      const matchDiet = !vegOnly || p.diet === 'veg';
      return matchCat && matchDiet;
    });
  }, [activeCat, vegOnly]);

  const handleSelectCat = (id: ProductCategoryId) => {
    setActiveCat(id);
    if (id === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: id });
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleSelectCat(PRODUCT_CATEGORIES[(idx + 1) % PRODUCT_CATEGORIES.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleSelectCat(
        PRODUCT_CATEGORIES[(idx - 1 + PRODUCT_CATEGORIES.length) % PRODUCT_CATEGORIES.length].id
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
            eyebrow="Visual Product Catalogue"
            title="Our Products"
            description="Browse our cakes, pastries, pizzas, sandwiches, and savoury snacks. Select any card for details and ordering enquiries."
          />
        </div>

        {/* Category Filter Tabs + Veg Only Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-gutter-xl">
          <div
            className="flex flex-wrap gap-gutter-sm"
            role="tablist"
            aria-label="Product categories"
          >
            {PRODUCT_CATEGORIES.map((cat, idx) => {
              const isActive = activeCat === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`products-tab-${cat.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="products-tabpanel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => handleSelectCat(cat.id)}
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

          <button
            type="button"
            aria-pressed={vegOnly}
            onClick={() => setVegOnly((prev) => !prev)}
            className={`inline-flex items-center gap-2 rounded-full px-gutter-md py-2 font-label text-label-md border transition-colors ${
              vegOnly
                ? 'bg-veg text-white border-veg'
                : 'bg-surface-container-lowest text-veg border-veg/40 hover:bg-veg/10'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${vegOnly ? 'bg-white' : 'bg-veg'}`}
              aria-hidden="true"
            />
            Marked Veg Only
          </button>
        </div>

        {/* Product Grid Panel */}
        <div
          id="products-tabpanel"
          role="tabpanel"
          aria-labelledby={`products-tab-${activeCat}`}
        >
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-gutter-xl text-center">
              <p className="font-title text-title-md text-on-surface">
                No marked vegetarian items match this category filter.
              </p>
              <p className="text-body-sm text-on-surface-variant mt-1">
                Please confirm eggless or vegetarian cake options directly at the store counter.
              </p>
              <button
                type="button"
                onClick={() => setVegOnly(false)}
                className="mt-gutter-md rounded-full bg-primary text-on-primary px-gutter-lg py-2 font-label text-label-md"
              >
                Show All Items
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={setSelectedProduct}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 bg-on-primary-container/80 backdrop-blur-sm flex items-center justify-center p-gutter-md"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProduct.name}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-cocoa-lg"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-surface-container-lowest/95 border border-outline-variant flex items-center justify-center hover:bg-vanilla z-10"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="patisserie-frame p-6 flex items-center justify-center">
                <div className="w-56 h-56 rounded-lg overflow-hidden border-2 border-white shadow-cocoa-md bg-vanilla">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.alt}
                    className={
                      selectedProduct.needsThumbnailCrop
                        ? 'photo-crop-square'
                        : 'photo-crop-clean'
                    }
                  />
                </div>
              </div>

              <div className="p-gutter-lg border-t border-outline-variant flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-headline text-headline-sm text-on-surface">
                    {selectedProduct.name}
                  </h2>
                  <span className="rounded-full bg-vanilla px-3 py-0.5 font-label text-label-sm text-on-surface border border-outline-variant/60">
                    {selectedProduct.badge}
                  </span>
                </div>
                <p className="text-body-md text-on-surface-variant">
                  {selectedProduct.description}
                </p>
                <p className="text-body-sm text-on-surface-variant">
                  Pricing &amp; customisation (weight, flavour, eggless options) available on
                  enquiry at the store.
                </p>
                <div className="pt-gutter-sm flex flex-wrap gap-gutter-sm">
                  <LinkButton
                    to={`/contact?item=${encodeURIComponent(selectedProduct.name)}`}
                    variant="primary"
                    size="md"
                  >
                    Enquire About This Item
                  </LinkButton>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="rounded-full px-gutter-lg py-2.5 font-label text-label-lg text-on-surface border border-outline-variant hover:bg-vanilla transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
