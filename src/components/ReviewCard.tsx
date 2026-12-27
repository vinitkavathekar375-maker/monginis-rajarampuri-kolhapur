import { Star } from 'lucide-react';
import type { ReviewEntry } from '../data/products';

interface ReviewCardProps {
  review: ReviewEntry;
  variant?: 'compact' | 'full';
}

export function ReviewCard({ review, variant = 'full' }: ReviewCardProps) {
  return (
    <article
      className={`reveal-item bg-surface-container-lowest rounded-md border border-outline-variant shadow-cocoa-sm flex flex-col justify-between gap-gutter-md ${
        variant === 'compact' ? 'p-gutter-lg' : 'p-gutter-xl'
      }`}
    >
      <div className="flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-gutter-sm">
          <div>
            <h3 className="font-title text-title-lg text-on-surface">{review.author}</h3>
            <p className="text-body-sm text-on-surface-variant">{review.meta}</p>
          </div>
          <div
            className="flex items-center gap-0.5 text-secondary shrink-0"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= review.rating ? 'fill-secondary text-secondary' : 'text-outline'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>

        <p className="text-body-md text-on-surface text-pretty">“{review.quote}”</p>
      </div>

      <p className="text-body-sm text-on-surface-variant border-t border-outline-variant pt-gutter-sm">
        {review.sourceNote}
      </p>
    </article>
  );
}
