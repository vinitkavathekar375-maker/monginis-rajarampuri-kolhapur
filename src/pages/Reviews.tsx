import { AlertCircle, ExternalLink, Star, StarHalf } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { REFERENCE_PDF_REVIEWS } from '../data/products';
import { ReviewCard } from '../components/ReviewCard';
import { AnimatedStat, RevealGroup } from '../components/ScrollAnimations';
import { ExternalLinkButton } from '../components/Button';

export function ReviewsPage() {
  return (
    <div className="min-h-screen py-section-sm lg:py-section-lg bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
        {/* Verified Monginis Listing Rating Hero */}
        <section className="bg-vanilla/70 rounded-xl border border-outline-variant p-gutter-lg sm:p-gutter-xl mb-section-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center shadow-cocoa-sm">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {BUSINESS.name} · Google Maps Listing
            </span>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
              Customer Reviews
            </h1>
            <p className="text-body-lg text-on-surface-variant text-pretty">
              Verified rating strictly from the {BUSINESS.name}, {BUSINESS.branch} Google listing
              at {BUSINESS.shortAddress}.
            </p>
            <div className="pt-gutter-sm">
              <ExternalLinkButton href={BUSINESS.googleMapsUrl} variant="primary" size="md">
                View Original Google Listing
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </ExternalLinkButton>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-xl flex flex-col items-center text-center gap-gutter-xs shadow-cocoa-sm">
            <AnimatedStat
              value={BUSINESS.rating.value}
              decimals={1}
              className="font-display text-display-lg text-on-surface"
            />
            <div className="flex items-center gap-1 text-secondary" aria-label="4.4 out of 5 stars">
              <Star className="w-5 h-5 fill-secondary text-secondary" aria-hidden="true" />
              <Star className="w-5 h-5 fill-secondary text-secondary" aria-hidden="true" />
              <Star className="w-5 h-5 fill-secondary text-secondary" aria-hidden="true" />
              <Star className="w-5 h-5 fill-secondary text-secondary" aria-hidden="true" />
              <StarHalf className="w-5 h-5 fill-secondary text-secondary" aria-hidden="true" />
            </div>
            <p className="font-title text-title-md text-on-surface tabular-nums">
              <AnimatedStat value={BUSINESS.rating.reviewCount} decimals={0} /> Verified Reviews
            </p>
            <p className="text-body-sm text-on-surface-variant">
              {BUSINESS.priceRange} · {BUSINESS.category}
            </p>
          </div>
        </section>

        {/* Source transparency note */}
        <div className="mb-gutter-lg rounded-md bg-secondary-container/45 border border-caramel/40 p-gutter-md flex items-start gap-gutter-sm">
          <AlertCircle className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-body-sm text-on-surface">
            <strong>Rating Note:</strong> The <strong>4.4 ★ (172 reviews)</strong> rating above is
            from the official Google Maps listing for {BUSINESS.name}, {BUSINESS.branch}. Please
            visit the original listing to browse the latest customer reviews.
          </p>
        </div>

        {/* Review Cards */}
        <RevealGroup className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {REFERENCE_PDF_REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} variant="full" />
          ))}
        </RevealGroup>
      </div>
    </div>
  );
}
