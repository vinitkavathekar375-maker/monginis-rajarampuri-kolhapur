import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  eyebrowTone?: 'secondary' | 'tertiary' | 'light';
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  size?: 'display-md' | 'headline-lg' | 'headline-md';
  rightSlot?: React.ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  eyebrowTone = 'secondary',
  align = 'left',
  as = 'h2',
  size = 'headline-lg',
  rightSlot,
}: SectionHeadingProps) {
  const eyebrowClass =
    eyebrowTone === 'tertiary'
      ? 'text-tertiary'
      : eyebrowTone === 'light'
      ? 'text-soft-peach'
      : 'text-secondary';

  const headingClass =
    size === 'display-md'
      ? 'font-display text-display-md-mobile lg:text-display-md'
      : size === 'headline-md'
      ? 'font-headline text-headline-md'
      : 'font-headline text-headline-lg-mobile lg:text-headline-lg';

  const HeadingTag = as;
  const textColor = eyebrowTone === 'light' ? 'text-on-primary' : 'text-on-surface';
  const descColor = eyebrowTone === 'light' ? 'text-vanilla' : 'text-on-surface-variant';

  if (rightSlot && align === 'left') {
    return (
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="max-w-2xl">
          {eyebrow && (
            <span className={`block font-label text-label-md uppercase tracking-wider ${eyebrowClass}`}>
              {eyebrow}
            </span>
          )}
          <HeadingTag className={`${headingClass} ${textColor} mt-gutter-xs text-balance`}>
            {title}
          </HeadingTag>
          {description && (
            <p className={`text-body-lg ${descColor} mt-gutter-sm text-pretty`}>{description}</p>
          )}
        </div>
        <div className="shrink-0">{rightSlot}</div>
      </div>
    );
  }

  return (
    <div className={align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}>
      {eyebrow && (
        <span className={`block font-label text-label-md uppercase tracking-wider ${eyebrowClass}`}>
          {eyebrow}
        </span>
      )}
      <HeadingTag className={`${headingClass} ${textColor} mt-gutter-xs text-balance`}>
        {title}
      </HeadingTag>
      {description && (
        <p className={`text-body-lg ${descColor} mt-gutter-sm text-pretty`}>{description}</p>
      )}
    </div>
  );
}
