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
    if (id === 'all') setSearchParams({});
    else setSearchParams({ category: id });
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
    <div className="max-w-7xl w-full mx-auto px-page-margin py-gutter-lg pb-section-sm flex flex-col gap-gutter-xl">
      {/* Sage Hero Banner */}
      <section className="rounded-xl bg-sage text-white p-gutter-lg sm:p-gutter-xl shadow-botanical-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-white/85 uppercase tracking-wider">
            Handcrafted Bakery Collection
          </span>
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-white">
            Our Products
          </h1>
          <p className="font-body text-body-md text-white/90 max-w-prose">
            Browse celebration cakes, pastries, pizzas, sandwiches, and savoury snacks available at
            our Rajarampuri counter. Click any card for details.
          </p>
        </div>
        <LinkButton to="/contact" variant="primary" size="lg" className="shrink-0">
          Enquire for Takeaway
        </LinkButton>
      </section>

      {/* Category Tabs + Veg Only Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div
          role="tablist"
          aria-label="Product categories"
          className="flex flex-wrap items-center gap-gutter-sm"
        >
          {PRODUCT_CATEGORIES.map((cat, idx) => {
            const isActive = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                id={`ptab-${cat.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="products-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => handleSelectCat(cat.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`rounded-full px-gutter-lg py-2 font-label text-label-lg transition-colors tabular-nums ${
                  isActive
                    ? 'bg-sage-dark text-white shadow-botanical-sm'
                    : 'bg-surface-container-low text-on-surface border border-outline-variant hover:border-sage-dark'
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

      <div id="products-panel" role="tabpanel" aria-labelledby={`ptab-${activeCat}`}>
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-gutter-xl text-center">
            <p className="font-title text-title-md text-sage-dark">
              No marked vegetarian items match this filter.
            </p>
            <p className="text-body-sm text-on-surface-variant mt-1">
              Please confirm eggless or vegetarian cake options directly at the counter.
            </p>
            <button
              type="button"
              onClick={() => setVegOnly(false)}
              className="mt-gutter-md rounded-full bg-sage-dark text-white px-gutter-lg py-2 font-label text-label-md"
            >
              Show All Items
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md"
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

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 bg-on-surface/80 backdrop-blur-sm flex items-center justify-center p-gutter-md"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProduct.name}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-botanical-lg"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-surface-container-lowest/95 border border-outline-variant flex items-center justify-center text-sage-dark hover:bg-surface-container-low z-10"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="h-64 overflow-hidden bg-surface-container-low">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.alt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-headline text-headline-sm text-sage-dark">
                    {selectedProduct.name}
                  </h2>
                  <span className="rounded-full bg-primary-container px-3 py-0.5 font-label text-label-sm text-on-primary-container">
                    {selectedProduct.subtitle}
                  </span>
                </div>
                <p className="text-body-md text-on-surface-variant">
                  {selectedProduct.description}
                </p>
                <p className="font-label text-label-sm text-terracotta">
                  {selectedProduct.priceNote}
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
                    className="rounded-full px-gutter-lg py-2.5 font-label text-label-lg text-sage-dark border border-sage-dark hover:bg-sage-dark hover:text-white transition-colors"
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
