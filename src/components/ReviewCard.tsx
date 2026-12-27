import { Star } from 'lucide-react';
import type { ReviewEntry } from '../data/products';

export function ReviewCard({ review }: { review: ReviewEntry }) {
  return (
    <article className="reveal-item rounded-md bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-botanical-sm">
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div>
            <h3 className="font-title text-title-md text-sage-dark">{review.author}</h3>
            <span className="font-body text-body-sm text-on-surface-variant">{review.meta}</span>
          </div>
          <div
            className="flex items-center gap-0.5 text-terracotta shrink-0"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= review.rating ? 'fill-terracotta text-terracotta' : 'text-outline'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
        <p className="font-body text-body-md text-on-surface text-pretty">“{review.quote}”</p>
      </div>
      <span className="font-label text-label-sm text-on-surface-variant border-t border-outline-variant/60 pt-gutter-sm">
        {review.sourceNote}
      </span>
    </article>
  );
}
