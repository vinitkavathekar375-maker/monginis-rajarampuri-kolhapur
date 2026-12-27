import { ExternalLink, Star, StarHalf } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { REFERENCE_PDF_REVIEWS } from '../data/products';
import { SectionRuleTitle } from '../components/BotanicalFiligree';
import { ReviewCard } from '../components/ReviewCard';
import { AnimatedStat, RevealGroup } from '../components/ScrollAnimations';
import { ExternalLinkButton } from '../components/Button';

export function ReviewsPage() {
  return (
    <div className="max-w-7xl w-full mx-auto px-page-margin py-gutter-lg pb-section-sm flex flex-col gap-gutter-xl">
      {/* Sage Rating Summary Hero */}
      <section className="rounded-xl bg-sage text-white p-gutter-lg sm:p-gutter-xl shadow-botanical-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-white/85 uppercase tracking-wider">
              {BUSINESS.name} · Google Maps
            </span>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-white">
              Loved by Kolhapur
            </h1>
            <p className="font-body text-body-md text-white/90 max-w-prose">
              Verified Google rating for our {BUSINESS.branch} 1st Lane bakery and cake shop.
            </p>
            <div className="pt-gutter-xs">
              <ExternalLinkButton href={BUSINESS.googleMapsUrl} variant="primary" size="lg">
                <span>View Google Listing</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </ExternalLinkButton>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg bg-surface-container-lowest text-on-surface p-gutter-lg shadow-botanical-lg flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col">
              <AnimatedStat
                value={BUSINESS.rating.value}
                decimals={1}
                className="font-display text-display-md text-sage-dark"
              />
              <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                <AnimatedStat value={BUSINESS.rating.reviewCount} decimals={0} /> Verified Reviews
              </span>
            </div>
            <div className="flex flex-col items-end gap-gutter-xs">
              <div className="flex items-center gap-0.5 text-terracotta" aria-label="4.4 out of 5 stars">
                <Star className="w-5 h-5 fill-terracotta text-terracotta" aria-hidden="true" />
                <Star className="w-5 h-5 fill-terracotta text-terracotta" aria-hidden="true" />
                <Star className="w-5 h-5 fill-terracotta text-terracotta" aria-hidden="true" />
                <Star className="w-5 h-5 fill-terracotta text-terracotta" aria-hidden="true" />
                <StarHalf className="w-5 h-5 fill-terracotta text-terracotta" aria-hidden="true" />
              </div>
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                {BUSINESS.priceRange}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-gutter-lg">
        <SectionRuleTitle title="Guest Highlights" />

        <RevealGroup className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {REFERENCE_PDF_REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </RevealGroup>

        <p className="text-body-sm text-on-surface-variant text-center">
          Note: The 4.4 ★ (172 reviews) summary belongs strictly to {BUSINESS.name},{' '}
          {BUSINESS.branch}. Visit the original Google listing to browse the latest customer reviews.
        </p>
      </section>
    </div>
  );
}
